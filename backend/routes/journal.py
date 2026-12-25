from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel
from typing import List, Optional


router = APIRouter(prefix='/api')


class Source(BaseModel):
    label: str
    url: str


class BodyBlock(BaseModel):
    type: str
    text: Optional[str] = None
    items: Optional[List[str]] = None
    label: Optional[str] = None
    cite: Optional[str] = None
    src: Optional[str] = None
    alt: Optional[str] = None
    caption: Optional[str] = None


class Article(BaseModel):
    slug: str
    category: str
    title: str
    date: str
    image: str
    imageAlt: str = ""
    excerpt: str
    seoDescription: Optional[str] = None
    featured: bool = False
    products: List[str] = []
    sources: List[Source] = []
    body: List[BodyBlock] = []


@router.get('/journal')
async def list_articles(request: Request):
    db = request.app.state.repository.db
    items = await db.journal.find({}, {'_id': 0}).to_list(1000)
    return items


@router.post('/journal/seed')
async def seed_journal(request: Request):
    db = request.app.state.repository.db
    count = await db.journal.count_documents({})
    if count > 0:
        return {'message': f'Collection already has {count} articles — skipped. DELETE all first to re-seed.'}
    return {'message': 'No seed data configured. Add articles via POST /api/journal.'}


@router.get('/journal/{slug}')
async def get_article(slug: str, request: Request):
    db = request.app.state.repository.db
    item = await db.journal.find_one({'slug': slug}, {'_id': 0})
    if not item:
        raise HTTPException(status_code=404, detail='Article not found')
    return item


@router.post('/journal', status_code=201)
async def create_article(article: Article, request: Request):
    db = request.app.state.repository.db
    existing = await db.journal.find_one({'slug': article.slug})
    if existing:
        raise HTTPException(status_code=409, detail='An article with this slug already exists')
    await db.journal.insert_one(article.model_dump())
    return article.model_dump()


@router.put('/journal/{slug}')
async def update_article(slug: str, article: Article, request: Request):
    db = request.app.state.repository.db
    result = await db.journal.replace_one({'slug': slug}, article.model_dump())
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Article not found')
    return article.model_dump()


@router.delete('/journal/{slug}')
async def delete_article(slug: str, request: Request):
    db = request.app.state.repository.db
    result = await db.journal.delete_one({'slug': slug})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail='Article not found')
    return {'message': f"Article '{slug}' deleted."}
