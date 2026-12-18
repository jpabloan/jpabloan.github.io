---
title: "pruebas unitarias en js"
description: "Anotaciones  introduccion a las pruebas unitarias"
date: 2026-10-04
author: "jpabloan"
draft: true
tags:
  - testing
  - js
featured: false
lang: es
---

## Estructura

- Introduccion a las pruebas.
- Técnicas para pruebas unitarias.
- Extraccio2n de dependencias.
- Herramientas de análisis estático.

**Requerimientos:** node.js, vscode

- Que es el unit testing? 
- Tipos de pruebas.
- vitest (aplicable a jest/mocha)
- Primeros tests, beneficios
- TDD
- Atajos vscode
- Code Coverage

## Que es Unit Testing?

El Unit Testing (o pruebas unitarias) consiste en escribir código diseñado específicamente para probar que otra parte de tu código de producción funciona correctamente.

En lugar de verificar manualmente una funcionalidad (como calcular un descuento) cada vez que haces un cambio, creas una función de prueba que valida automáticamente la lógica. Si la prueba pasa, obtienes un resultado exitoso; si falla, el sistema te alerta, permitiéndote detectar errores antes de llegar a producción.



Pongamos como ejemplo que tenemos una funcion fundamental de nuestra aplicacion como

```js
calcular_descuento()
```

si se ejecuta mal y aplica un descuento mal se tiene que aplicar si lo ve el cleinte.

En este caso tienes probar manualmente la aplicacion:

- Tienes quelevantar la aplicacion
- Ejecutar
- Iniciar sesion
- Realizar una compra
- Aplicar el cupon de descuento al producto 
- Corroborar que se aplique el descuento correctamente. 

Todo este proceso para intentar reproducir el bug.

Cada vez que haya un cambio a la logica de calcular descuento tendras que probar cada 
flujo que toque esa funcion. Lo cual puede tomar bastante tiempo y ser bastante tedioso.

En vez de ello podras crear una funcion para probar ```calcular_descuento();```

```js
test_calcular_descuento();
```
 que lance un error si falla ejecutada por un test runner.

que pruebe automaticamente

Esta funcion es ejecutada por un test runner.
test runner (ok) check verde si falla check rojo
se pueden integrar a un pipeline CI/CD  si falla uno se cancela el deploy si pasn se realiza el deploy.

Codigo produccion | Codigo de Pruebas (ejecuta el codigo de prod para que funcione)

## Tipos de pruebas

La pirámide de testing es un modelo conceptual utilizado en la industria del software para estructurar la estrategia de pruebas de una aplicación. 

Se organiza en tres niveles, donde cada uno equilibra el costo, la velocidad y la confiabilidad:

### Base:

**Unit Tests (Pruebas Unitarias):** Son la parte más amplia de la pirámide. Se encargan de probar unidades pequeñas de funcionamiento, como una función o una clase aislada. Son extremadamente rápidas y económicas de ejecutar.

### Nivel medio:
**Pruebas de Integración:** Se sitúan sobre las unitarias. Aquí se verifica que varios componentes o módulos funcionen correctamente cuando interactúan entre sí, por ejemplo, la conexión de un controlador con una base de datos.

### Cima: 
**Pruebas End-to-End (E2E):** Son las pruebas de la punta de la pirámide. Evalúan el flujo completo de la aplicación desde la perspectiva del usuario final (como un proceso de compra completo). Aunque ofrecen alta confiabilidad, son las más lentas y costosas de implementar y ejecutar.

La recomendación general es mantener esta jerarquía: tener una gran cantidad de pruebas unitarias, un número moderado de pruebas de integración y un número menor de pruebas end-to-end para maximizar la eficiencia en el desarrollo.

### Por que se priorizan los test unitarios?

Se priorizan los test unitarios porque ocupan la base de la pirámide de testing, lo que los convierte en la herramienta más eficiente y económica para garantizar la calidad del software.

Las razones principales por las que se favorecen sobre otros tipos de pruebas (como las de integración o end-to-end) son:

**Velocidad de ejecución:**
Son extremadamente rápidos. Es posible ejecutar cientos o miles de pruebas unitarias en una fracción de segundo, lo que permite obtener retroalimentación inmediata durante el desarrollo.

**Bajo costo:** A diferencia de las pruebas end-to-end, que son lentas y costosas de implementar y mantener, las pruebas unitarias son "baratas" de producir, ya que se enfocan en unidades aisladas de código, como funciones o clases específicas.

**Precisión en la detección:** Al probar componentes aislados, cuando una prueba falla, es mucho más sencillo identificar exactamente qué parte del código tiene el error, facilitando la corrección inmediata.

Aunque a medida que subimos en la pirámide aumenta la confiabilidad del flujo completo, la estrategia recomendada es mantener una gran base de test unitarios que actúen como la primera línea de defensa para prevenir errores antes de pasar a etapas más complejas.

### Que son las pruebas de integración?

Las pruebas de integración son un nivel de testing que se sitúa en la parte intermedia de la pirámide de testing, justo por encima de las pruebas unitarias (0:21:20-0:21:50).

Su objetivo principal es verificar que varios componentes o módulos de una aplicación funcionen correctamente cuando interactúan entre sí (0:22:45-0:23:00). A diferencia de las pruebas unitarias, que se enfocan en una sola función o clase de forma aislada, estas pruebas aseguran que las conexiones y la comunicación entre diferentes partes del sistema sean coherentes.

**Ejemplo común - Probar el endpoint de una API:** Aquí no solo se valida que el controlador responda, sino que también se comprueba que logre conectarse exitosamente con la base de datos y que la información recuperada sea la correcta.

En cuanto a su ejecución, suelen ser más lentas que las pruebas unitarias, pero ofrecen un nivel de confianza superior al evaluar el funcionamiento conjunto de las piezas.

### Como funcionan las pruebas end-to-end?

Las pruebas end-to-end (E2E) se ubican en la parte superior de la pirámide de testing y su objetivo principal es evaluar el flujo completo de una aplicación desde la perspectiva del usuario final. 

En lugar de probar componentes aislados, estas pruebas simulan la experiencia completa del usuario en el sistema. Por ejemplo, en un carrito de compras, el test se encarga de realizar todas estas acciones: iniciar sesión, buscar un producto, agregarlo al carrito, presionar el botón de comprar y completar los campos del formulario de pago. 

Aunque estas pruebas ofrecen una alta confiabilidad sobre el funcionamiento real de la aplicación, son las más lentas y costosas de implementar y ejecutar en comparación con los tests unitarios o de integración.

Deberías usarlas en las siguientes situaciones:

Al finalizar una funcionalidad completa: Son ideales para verificar el flujo de trabajo completo del usuario, ya sea en un "camino feliz" o probar casos borde.

Para obtener mayor confiabilidad: Ofrecen una alta seguridad sobre el comportamiento de toda la aplicación.

Cabe mencionar que el uso de cada tipo de prueba debe ser pragmático. No es necesario ejecutar una prueba E2E si solo vas a cambiar una línea pequeña de código; en ese caso, es mucho más eficiente recurrir a un test unitario.

## Beneficios principales:

**Detección temprana de errores:** Encuentras fallos mucho antes de que afecten al usuario final, lo que reduce costos de reparación.

**Refactorización segura:** Puedes cambiar la estructura interna de tu código con confianza, sabiendo que las pruebas te avisarán si rompes algo.

**Documentación viva:** Los tests explican cómo debería comportarse el código, ayudando a otros desarrolladores a entender la lógica implementada.

**Casos borde:** Te obligan a pensar en situaciones inusuales o críticas que podrían salir mal, creando software más robusto.


## Herramientas para testing.

Para realizar pruebas de software, un buen framework o herramienta de testing debe contar con cuatro elementos fundamentales:

1.  **Test Runner:** El motor que ejecuta las pruebas.
2.  **Assertion Libraries:** Herramientas que definen si un test ha tenido éxito o ha fallado.
3.  **Mocking Tools:** Permiten reemplazar dependencias para asegurar la consistencia en los tests.
4.  **Herramientas de cobertura de código (Code Coverage):** Permiten verificar qué partes del código están siendo evaluadas por tus tests.

En el mercado existen diversas opciones como **Jest, Jasmine, Mocha <- SINON + CHAI, Vitest, Cypress y Playwright**. 

Aunque algunos están más enfocados en pruebas *end-to-end* (como Cypress y Playwright), el curso utiliza **Vitest** por ser un framework moderno, rápido y ligero, cuyos conceptos son aplicables a cualquier otra herramienta de testing que decidas utilizar profesionalmente.

Repositorio:
```bash
git clone https://github.com/nschurmann/javascript-unit-testing.git
```

Instalacion de vitest a las dependencias de desarrollo:
```bash
npm i -D vitest
```

Editamos package.json y agregamos lo siguiente a los scripts:
```json
"test": "vitest"
```

ejecutamos tests con npm test:
```bash
jpan@Juans-Mac-mini javascript-unit-testing % npm test
npm notice run javascript-unit-testing@0.0.0 test
npm notice run vitest

 DEV  v5.0.3 /Users/jpan/Projects/javascript-unit-testing

No test files found. You can change the file name pattern by pressing "p"

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/.git/**
```

en este caso no tenemos ningun test por eso marca ese error al no encontrar ningun test. Los tests llevaran la extension .test.js o .spec.js y se exluyen las carpetas de modulos de node y git.

### Primer test

Abrimos 01 - intro.js. Una de las convenciones para crear pruebas es crear la prueba junto al archivo que probaremos y nombrarlo del mismo modo pero con la extension .spec.js o test.js en este caso sera 01 - intro.test.js y lo abrimos en un split pane.



-----

## Resumen

Introducción práctica al Unit Testing (pruebas unitarias) en JavaScript. Explica los fundamentos necesarios para escribir código más confiable y fácil de mantener.

**Puntos clave del curso:**
**¿Qué es el Unit Testing?:** Se define como la creación de pruebas automatizadas que validan que una unidad pequeña de código (una función, por ejemplo) se comporte como se espera.

**Beneficios:** Ayuda a detectar errores tempranamente (evitando costes mayores en producción), permite refactorizar código con seguridad y sirve como documentación viva del comportamiento esperado.

**Estrategia y tipos de tests:** Se introduce la pirámide de testing, diferenciando entre pruebas unitarias, de integración y end-to-end (E2E), centrando el curso exclusivamente en las unitarias por su rapidez y menor coste.

**Herramientas:** Se utiliza Vitest por ser un framework moderno, rápido y ligero, cuyos conceptos son trasladables a otras herramientas como Jest o Mocha.

**TDD (Test Driven Development):** Se explica la metodología de escribir primero los tests antes que la implementación, fomentando el diseño de software más limpio y evitando la sobreingeniería.

Preparación del ambiente de desarrollo y en la ejecución de los primeros ejercicios prácticos, enfatizando la importancia de entender los fundamentos antes de delegar tareas a la inteligencia artificial.
