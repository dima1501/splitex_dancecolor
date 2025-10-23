import gulp from "gulp";
import concat from "gulp-concat";
import browsersync from "browser-sync";
import debug from "gulp-debug";
import { paths } from "../gulpfile.babel.js";

gulp.task("scripts", () => {
    return gulp.src([
        "./src/blocks/**/*.js"       // потом блоки
    ])
    .pipe(concat("main.js"))
    .pipe(gulp.dest(paths.scripts.dist))
    .pipe(debug({ title: "Concat JS" }))
    .on("end", browsersync.reload);
});

