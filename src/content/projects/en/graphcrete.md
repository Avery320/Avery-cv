---
title: "Graphcrete: Robotic 3D Concrete Printing for Mold Construction Methodology"
description: "Robotic Concrete Printing | Robotic Fabrication | Grasshopper"
order: 3
cover: "../../../assets/projects/graphcrete.jpg"
---

# Graphcrete

### Robotic 3D Concrete Printing for Mold Construction Methodology

## Introduction

Graphcrete explores the potential of robotically 3D-printed concrete as formwork for building components. In this column system, the printed concrete serves as formwork around a reinforced concrete core, which provides the structural support.

<div class="image-grid image-grid-3">
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/001.png?updatedAt=1770897662130" alt="Graphcrete column" />
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/002.jpeg?updatedAt=1770897640818" alt="Graphcrete fabrication" />
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/003.jpg?updatedAt=1770897639932" alt="Graphcrete detail" />
</div>

## Design

The design emphasizes the layered surface character of 3D concrete printing and integrates parametric form generation with robotic fabrication control. The workflow develops the column's form, texture, and mesh as three interconnected layers of design.

The structural geometry establishes the basis for the column's form. This geometry is converted into a parametrically controlled mesh surface, whose properties guide the application of a multi-scale Truchet pattern. The resulting column design expresses a hierarchy of surface textures across different scales.

![Design Diagram](https://ik.imagekit.io/cheng3n/Graphcrete/%E5%BD%A2%E9%AB%94%E8%A8%AD%E8%A8%88.png?updatedAt=1770897658350)

### Form

The form is governed by structural requirements. The design adopts a 40 mm concrete cover for the reinforcement, following the concrete design provisions used for this project. Starting from a cylindrical geometry, an additional 60 mm cover allowance enables the column's cross-sectional dimensions to vary from 450 to 570 mm.

To achieve greater formal variation within these structural constraints, the column tapers from a wider base to a narrower top. Where the outer profile extends beyond the structural envelope, a double-wall printing strategy is used. The outer wall defines the finished surface and maintains the column's overall texture, while the inner wall defines a circular structural section with a diameter of 450 mm.

![Structure Design](https://ik.imagekit.io/cheng3n/Graphcrete/str_design.jpeg?updatedAt=1770897653054)

### Texture

The texture design combines geometric logic with visual hierarchy. It builds on the vocabulary of Truchet patterns and extends it through a multi-scale approach. Variations in local details create a richer surface expression, while the overall composition explores the tension between order and randomness.

<div class="image-grid image-grid-2">
  <div class="image-grid">
    <img src="https://ik.imagekit.io/cheng3n/Graphcrete/MultiScaleTruchetPattern_02.jpg?updatedAt=1770897643741" alt="Multi-scale Truchet Pattern rule" />
    <img src="https://ik.imagekit.io/cheng3n/Graphcrete/MultiScaleTruchetPattern_01.jpg?updatedAt=1770897644550" alt="Multi-scale Truchet Pattern" />
  </div>
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/MappingPattern.jpeg?updatedAt=1770897649109" alt="Mapping Pattern" />
</div>

### Mesh

A mesh is a data structure widely used in 3D modeling and computer graphics. It consists of vertices, edges, and faces that represent the shape and surface of a three-dimensional object.

Starting from the column's form, the design reconstructs its geometry as a mesh of diamond-shaped faces. The mesh provides parametric control over the overall geometry and its scale, as well as the size and density of the surface details.

  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/mesh.png?updatedAt=1770897644920" alt="Graphcrete mesh" />

  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/facade.png?updatedAt=1770897662159" alt="Graphcrete facade" />

## Fabrication

![Segmented Printing Model](https://ik.imagekit.io/cheng3n/Graphcrete/segmented_printing_model.png?updatedAt=1770897656293)

### Module01 Printing Demo

<div class="not-prose my-6 aspect-video overflow-hidden rounded-lg bg-base-200">
  <video class="h-full w-full" src="https://ik.imagekit.io/cheng3n/Graphcrete/M1_printing_demo.mp4" controls playsinline preload="metadata"></video>
</div>

### Module06 Printing Demo

<div class="not-prose my-6 aspect-video overflow-hidden rounded-lg bg-base-200">
  <video class="h-full w-full" src="https://ik.imagekit.io/cheng3n/Graphcrete/M6_printing_demo.mp4?updatedAt=1765226514854" controls playsinline preload="metadata"></video>
</div>

## Construction

The prefabricated concrete formwork modules are lifted into position and assembled on site. Concrete is then cast into the assembled formwork to create the final concrete components.

<div class="image-grid image-grid-2">
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/3DCP_CONSTRUCTION0.jpg?updatedAt=1770897640286" alt="3D concrete printing construction" />
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/construction_workflow.gif?updatedAt=1770897678323" alt="Graphcrete construction workflow" />
</div>

---

<div class="image-grid image-grid-4">
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/3DCP_CONSTRUCTION1.png?updatedAt=1770897664873" alt="Graphcrete construction step 1" />
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/3DCP_CONSTRUCTION2.png?updatedAt=1770897666085" alt="Graphcrete construction step 2" />
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/3DCP_CONSTRUCTION3.png?updatedAt=1770897664444" alt="Graphcrete construction step 3" />
  <img src="https://ik.imagekit.io/cheng3n/Graphcrete/3DCP_CONSTRUCTION4.png?updatedAt=1770897665425" alt="Graphcrete construction step 4" />
</div>

## Work

![Graphcrete](https://ik.imagekit.io/cheng3n/Graphcrete/graphcrete_01?updatedAt=1765216268493)

## Design Group

- Design and fabrication — Cheng-En Tsai (蔡承恩)
- Structural design — Shih Shen (沈實)
- Advisors — Chia-Ching Yen (顏嘉慶), Yang-Ting Shen (沈揚庭), Yi-Hsuan Tu (杜怡萱)
- Date — November 2024
- Special thanks — Designer 毛映壹 of Shyh Auh Arch (式奧建築)
- Experimental assistance — Meng-Tse Tu (杜孟澤), 鄭又碩, 鄭睿
- Construction team — Shyh Auh Arch (式奧建築), Mi-Chi Wang (王宓琦), Lien-Kai Huang (黃廉凱), Yu-Hao Chen (陳宥豪), Meng-Tse Tu (杜孟澤), Wei Hsu (徐薇), 翁凱凌
