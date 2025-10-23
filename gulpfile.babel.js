"use strict";

import gulp from "gulp";
import debug from "gulp-debug";
import browsersync from "browser-sync";
import requireDir from "require-dir";

// Пути к исходникам
const paths = {
    views: {
        src: [
            "./src/views/index.pug",
            "./src/views/pages/*.pug"
        ],
        dist: "./dist/",
        watch: [
            "./src/blocks/**/*.pug",
            "./src/views/**/*.pug"
        ]
    },
    styles: {
        src: "./src/styles/main.{scss,sass}",
        dist: "./dist/styles/",
        watch: [
            "./src/blocks/**/*.{scss,sass}",
            "./src/styles/**/*.{scss,sass}"
        ]
    },
    scripts: {
        src: "./src/js/index.js",
        dist: "./dist/js/",
        watch: [
            "./src/blocks/**/*.js",
            "./src/js/**/*.js"
        ]
    },
    images: {
        src: [
            "./src/img/**/*.{jpg,jpeg,png,gif,tiff,svg}",
            "!./src/img/favicon/*.{jpg,jpeg,png,gif,tiff}"
        ],
        dist: "./dist/img/",
        watch: "./src/img/**/*.{jpg,jpeg,png,gif,svg}"
    },
    sprites: {
        src: "./src/img/svg/*.svg",
        dist: "./dist/img/sprites/",
        watch: "./src/img/svg/*.svg"
    },
    fonts: {
        src: "./src/fonts/**/*.{woff,woff2}",
        dist: "./dist/fonts/",
        watch: "./src/fonts/**/*.{woff,woff2}"
    },
    favicons: {
        src: "./src/img/favicon/*.{jpg,jpeg,png,gif,tiff}",
        dist: "./dist/img/favicons/",
    },
    gzip: {
        src: "./src/.htaccess",
        dist: "./dist/"
    },
    video: {
        src: "./src/video/**/*",
        dist: "./dist/video/",
        watch: "./src/video/**/*"
    },
    vendor: {
        js: "./src/libs/**/*.js",
        css: "./src/libs/**/*.css",
        dist: "./dist/vendor/"
    }
};

// Подключаем все таски из папки gulp-tasks
requireDir("./gulp-tasks/");

// Таск для копирования видео
gulp.task("video", () => {
    return gulp.src(paths.video.src)
        .pipe(gulp.dest(paths.video.dist))
        .pipe(debug({ title: "Video files" }))
        .on("end", browsersync.reload);
});

// Таски для копирования библиотек JS и CSS
gulp.task("vendor-css", () => {
    return gulp.src(paths.vendor.css, { base: "src/libs" })
        .pipe(gulp.dest(paths.vendor.dist + "/css"))
        .pipe(debug({ title: "Vendor CSS" }))
        .on("end", browsersync.reload);
});

// JS
gulp.task("vendor-js", () => {
    return gulp.src(paths.vendor.js, { base: "src/libs" })
        .pipe(gulp.dest(paths.vendor.dist + "/js"))
        .pipe(debug({ title: "Vendor JS" }))
        .on("end", browsersync.reload);
});

// Основные сборки
export const development = gulp.series(
    "clean",
    gulp.parallel([
        "views",
        "styles",
        "scripts",
        "images",
        "webp",
        "sprites",
        "fonts",
        "favicons",
        "video",
        "vendor-js",
        "vendor-css"
    ]),
    gulp.parallel("serve")
);

export const prod = gulp.series(
    "clean",
    gulp.parallel([
        "views",
        "styles",
        "scripts",
        "images",
        "webp",
        "sprites",
        "fonts",
        "favicons",
        "gzip",
        "video",
        "vendor-js",
        "vendor-css"
    ])
);

export { paths };
export default development;
