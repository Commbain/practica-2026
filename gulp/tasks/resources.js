export const resources = () => {
  return app.gulp.src(`${app.paths.resourcesFolder}/**`, { encoding: false, dot: true })
    .pipe(app.gulp.dest(app.paths.base.build))
}
