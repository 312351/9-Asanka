-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fullname" TEXT NOT NULL,
    "username" TEXT,
    "email" TEXT,
    "name" TEXT,
    "birth_date" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."JudulAnime" (
    "id" SERIAL NOT NULL,
    "judul" TEXT,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "sinopsis" TEXT NOT NULL,

    CONSTRAINT "JudulAnime_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Genre" (
    "id" SERIAL NOT NULL,
    "genre" TEXT,
    "descipt" TEXT,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Genre_Anime" (
    "id" SERIAL NOT NULL,
    "JudulAnimeId" INTEGER NOT NULL,
    "GenreId" INTEGER NOT NULL,

    CONSTRAINT "Genre_Anime_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Char_Fiksi" (
    "id" SERIAL NOT NULL,
    "nama_char" TEXT,

    CONSTRAINT "Char_Fiksi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Anime" (
    "id" SERIAL NOT NULL,
    "nama_charId" INTEGER NOT NULL,
    "Genre_AnimeId" INTEGER NOT NULL,

    CONSTRAINT "Anime_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Genre_genre_key" ON "public"."Genre"("genre");

-- CreateIndex
CREATE UNIQUE INDEX "Char_Fiksi_nama_char_key" ON "public"."Char_Fiksi"("nama_char");

-- AddForeignKey
ALTER TABLE "public"."Genre_Anime" ADD CONSTRAINT "Genre_Anime_JudulAnimeId_fkey" FOREIGN KEY ("JudulAnimeId") REFERENCES "public"."JudulAnime"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Genre_Anime" ADD CONSTRAINT "Genre_Anime_GenreId_fkey" FOREIGN KEY ("GenreId") REFERENCES "public"."Genre"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Anime" ADD CONSTRAINT "Anime_nama_charId_fkey" FOREIGN KEY ("nama_charId") REFERENCES "public"."Char_Fiksi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Anime" ADD CONSTRAINT "Anime_Genre_AnimeId_fkey" FOREIGN KEY ("Genre_AnimeId") REFERENCES "public"."JudulAnime"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
