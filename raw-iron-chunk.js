// Asset: raw_iron_chunk | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Raw Iron Ore Cluster

export const meta = {
    id: 'raw_iron_chunk',
    name: 'Raw Iron Chunk',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crafting_resource', 'harvestable_ore', 'collectible_pickup'],
    sceneTags: ['iron', 'ore', 'chunk', 'mineral', 'crafting', 'mining', 'forge', 'stylized', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        oreGrade: { type: 'select', group: 'style', default: 'rich_hematite', options: ['rough_pig', 'rich_hematite', 'magnetite_vein', 'meteoric_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chunkHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.66, step: 0.04 },
        veinCount: { type: 'number', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasMiningWedge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Hematite Chunk', values: { oreGrade: 'rich_hematite', accentColor: '', chunkHeight: 0.48, veinCount: 6, hasMiningWedge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Pig-Iron Nugget', values: { oreGrade: 'rough_pig', accentColor: '', chunkHeight: 0.34, veinCount: 3, hasMiningWedge: false, nightMode: false, scale: 0.78 } },
        grand_max: { label: 'Motherlode Magnetite', values: { oreGrade: 'magnetite_vein', accentColor: '', chunkHeight: 0.64, veinCount: 9, hasMiningWedge: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Meteoric Slag', values: { oreGrade: 'meteoric_dark', accentColor: '#FF9E2C', chunkHeight: 0.52, veinCount: 7, hasMiningWedge: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unworked Vein Cluster', values: { oreGrade: 'rich_hematite', accentColor: '', chunkHeight: 0.42, veinCount: 8, hasMiningWedge: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forged_iron_ingot_stack', 'miners_pickaxe_prop', 'smelting_crucible_pot', 'wooden_ore_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeSmoothBlob, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const oreGrade = pick(options.oreGrade, ['rough_pig', 'rich_hematite', 'magnetite_vein', 'meteoric_dark'], 'rich_hematite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chunkHeight = clamp(options.chunkHeight, 0.34, 0.66, 0.48);
    const veinCount = clampInt(options.veinCount, 3, 9, 6);
    const hasMiningWedge = options.hasMiningWedge !== undefined ? Boolean(options.hasMiningWedge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ oreGrade, accentColor, chunkHeight, veinCount, hasMiningWedge, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: oreGrade
    });

    const PALETTES = {
        rough_pig: { stone: '#686F7A', oxide: '#8B5439', iron: '#5B6470', cleavage: '#9AA6B5', ember: '#FF8A2A', tag: '#C99A48' },
        rich_hematite: { stone: '#575E69', oxide: '#964734', iron: '#49525E', cleavage: '#B4C0CE', ember: '#FF9E2C', tag: '#D4A24C' },
        magnetite_vein: { stone: '#454C57', oxide: '#6C5447', iron: '#3A424E', cleavage: '#C4D2E0', ember: '#00E5FF', tag: '#D9AE59' },
        meteoric_dark: { stone: '#363A45', oxide: '#6D3E36', iron: '#2F3642', cleavage: '#A6B6CC', ember: '#FF6B2B', tag: '#C48F3F' }
    };
    const pal = PALETTES[oreGrade] || PALETTES.rich_hematite;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        chunkH: chunkHeight * S,
        rCore: 0.22 * S,
        rBase: 0.28 * S,
        hRatio: Math.max(0.76, Math.min(1.38, chunkHeight / 0.46)),
        baseH: 0.13 * S,
        veinCount,
        hasMiningWedge: hasMiningWedge ? 1 : 0,
        wedgeW: 0.056 * S,
        wedgeH: 0.145 * S,
        wedgeD: 0.028 * S,
        tagW: 0.088 * S,
        tagH: 0.062 * S,
        tagD: 0.011 * S
    });

    const matStone = makeMat('mat_matrix_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matOxide = makeMat('mat_oxide_crust', 'secondary_trim', {
        color: pal.oxide,
        roughness: 0.82,
        metalness: 0.08,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matIron = makeMat('mat_raw_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matCleavage = makeMat('mat_bright_cleavage', 'metal_hardware', {
        color: pal.cleavage,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_tag', 'metal_hardware', {
        color: pal.tag,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_ember_seam', 'emissive_core', {
        color: emberHex,
        roughness: 0.16,
        metalness: 0.10,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matAssayDecal = makeCanvasDecal('mat_assay_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = 10;
        ctx.strokeRect(16, 16, w - 32, h - 32);

        ctx.fillStyle = '#3B2814';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Fe-26', w * 0.5, h * 0.42, w - 56);

        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('RAW ORE', w * 0.5, h * 0.74, w - 56);
    }, {
        width: 256,
        height: 192,
        roughness: 0.48,
        metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.oreGrade] || PALETTES.rich_hematite;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_matrix_stone) matByName.mat_matrix_stone.color.set(p.stone);
        if (matByName.mat_oxide_crust) matByName.mat_oxide_crust.color.set(p.oxide);
        if (matByName.mat_raw_iron) matByName.mat_raw_iron.color.set(p.iron);
        if (matByName.mat_bright_cleavage) matByName.mat_bright_cleavage.color.set(p.cleavage);
        if (matByName.mat_brass_tag) matByName.mat_brass_tag.color.set(p.tag);
        if (matByName.mat_ember_seam) {
            matByName.mat_ember_seam.color.set(eHex);
            setDayEmissive(matByName.mat_ember_seam, eHex, 0.22);
            setNightEmissive(matByName.mat_ember_seam, eHex, 1.35);
        }
    });

    const wSeg = lodSeg(11, 7);
    const hSeg = lodSeg(8, 5);

    // 1. Primary Mass: Grounded Base Plinth + Core Boulder + Asymmetric Shoulders + Oxide Cap
    const baseGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rBase, {
            wSeg, hSeg, amp: 0.14, freq: 2.3,
            scaleX: 1.12, scaleY: 0.42, scaleZ: 1.02, seed: 109
        })),
        0.12
    );
    const baseMesh = markNamedPart(makeMesh('ore_base_plinth', baseGeo, matStone));
    baseMesh.position.set(0, L.baseH * 0.62, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rCore, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.19, freq: 2.5,
            scaleX: 1.14, scaleY: L.hRatio, scaleZ: 1.04, seed: 211
        })),
        0.16
    );
    const coreMesh = markNamedPart(makeMesh('ore_core_boulder', coreGeo, matStone));
    coreMesh.position.set(-0.015 * S, L.chunkH * 0.48, 0.01 * S);
    coreMesh.rotation.set(0.05, 0.22, -0.06);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const shoulderLGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rCore * 0.68, {
            wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.18, freq: 2.8,
            scaleX: 1.08, scaleY: 0.92 * L.hRatio, scaleZ: 0.96, seed: 307
        })),
        0.15
    );
    const shoulderL = markNamedPart(makeMesh('ore_shoulder_l', shoulderLGeo, matIron));
    shoulderL.position.set(-L.rCore * 0.56, L.chunkH * 0.34, L.rCore * 0.34);
    shoulderL.rotation.set(0.14, -0.45, 0.18);
    animGroup.add(shoulderL);
    shoulderLGeo.dispose();

    const buttressRGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rCore * 0.72, {
            wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.17, freq: 2.6,
            scaleX: 1.12, scaleY: 0.84 * L.hRatio, scaleZ: 1.05, seed: 419
        })),
        0.14
    );
    const buttressR = markNamedPart(makeMesh('ore_buttress_r', buttressRGeo, matStone));
    buttressR.position.set(L.rCore * 0.54, L.chunkH * 0.32, -L.rCore * 0.36);
    buttressR.rotation.set(-0.12, 0.52, -0.15);
    animGroup.add(buttressR);
    buttressRGeo.dispose();

    const oxideCapGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rCore * 0.56, {
            wSeg: lodSeg(9, 6), hSeg: lodSeg(6, 4), amp: 0.16, freq: 3.1,
            scaleX: 1.24, scaleY: 0.56, scaleZ: 1.08, seed: 523
        })),
        0.11
    );
    const oxideCap = markNamedPart(makeMesh('ore_oxide_cap', oxideCapGeo, matOxide));
    oxideCap.position.set(-0.04 * S, L.chunkH * 0.68, -0.05 * S);
    oxideCap.rotation.set(-0.18, 0.35, 0.14);
    animGroup.add(oxideCap);
    oxideCapGeo.dispose();

    // 2. Secondary Mass: Protruding Faceted Metallic Iron Veins (360-degree coverage)
    const hexPts = [
        [0.0, 1.0], [0.84, 0.48], [0.78, -0.52],
        [0.0, -0.96], [-0.82, -0.46], [-0.86, 0.44]
    ];

    for (let i = 0; i < L.veinCount; i++) {
        const u = i / L.veinCount;
        const az = u * Math.PI * 2 + 0.38;
        const elev = 0.18 + ((i % 3) * 0.24) + (rand() - 0.5) * 0.08;
        const rVein = (0.044 + (i % 3) * 0.012) * S;
        const veinDepth = (0.075 + (i % 2) * 0.028) * S;

        const scaledPts = hexPts.map(([px, py]) => [px * rVein, py * rVein * (0.86 + (i % 2) * 0.22)]);
        const veinGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeBeveledExtrude(scaledPts, veinDepth, 0.008 * S, {
                axis: 'z',
                bevelSegments: 2,
                creaseDeg: 36
            })),
            0.20
        );

        const veinMesh = makeMesh(`ore_iron_vein_${i + 1}`, veinGeo, i % 3 === 0 ? matCleavage : matIron);
        const radialDist = L.rCore * (0.76 - elev * 0.20);
        const vx = Math.cos(az) * radialDist;
        const vz = Math.sin(az) * radialDist;
        const vy = L.chunkH * (0.28 + elev * 0.72);
        veinMesh.position.set(vx, vy, vz);
        veinMesh.lookAt(vx * 2.2, vy + elev * 0.42 * S, vz * 2.2);
        veinMesh.rotateZ((rand() - 0.5) * 0.65);
        animGroup.add(veinMesh);
        veinGeo.dispose();
    }

    // 3. Bright Specular Cleavage Facets (Front-Left, Crown, Back-Right)
    const cleavageSpecs = [
        { pos: [0.06 * S, L.chunkH * 0.54, L.rCore * 0.78], rot: [-0.22, 0.28, 0.18], size: [0.095 * S, 0.072 * S, 0.042 * S] },
        { pos: [-0.07 * S, L.chunkH * 0.80, 0.04 * S], rot: [0.32, -0.42, -0.26], size: [0.086 * S, 0.064 * S, 0.040 * S] },
        { pos: [0.05 * S, L.chunkH * 0.48, -L.rCore * 0.76], rot: [0.18, Math.PI - 0.25, -0.14], size: [0.092 * S, 0.068 * S, 0.042 * S] }
    ];
    for (let i = 0; i < cleavageSpecs.length; i++) {
        const sp = cleavageSpecs[i];
        const cGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeRoundedBox(sp.size[0], sp.size[1], sp.size[2], 0.010 * S, 1, 2.35)),
            0.22
        );
        const cMesh = makeMesh(`ore_cleavage_facet_${i + 1}`, cGeo, matCleavage);
        cMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        cMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // 4. Localized Ember / Mineral Fracture Seams (<= 8% surface area for nightMode pop)
    const seamCurves = [
        [
            [-L.rCore * 0.48, L.chunkH * 0.24, L.rCore * 0.56],
            [-L.rCore * 0.18, L.chunkH * 0.42, L.rCore * 0.78],
            [L.rCore * 0.12, L.chunkH * 0.58, L.rCore * 0.64]
        ],
        [
            [L.rCore * 0.52, L.chunkH * 0.28, L.rCore * 0.28],
            [L.rCore * 0.62, L.chunkH * 0.48, -L.rCore * 0.06],
            [L.rCore * 0.36, L.chunkH * 0.66, -L.rCore * 0.34]
        ],
        [
            [-L.rCore * 0.44, L.chunkH * 0.32, -L.rCore * 0.58],
            [-L.rCore * 0.14, L.chunkH * 0.52, -L.rCore * 0.72],
            [L.rCore * 0.18, L.chunkH * 0.44, -L.rCore * 0.62]
        ]
    ];
    for (let i = 0; i < seamCurves.length; i++) {
        const seamGeo = makeTaperedTube(seamCurves[i], [0.008 * S, 0.015 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 0.65 });
        animGroup.add(makeMesh(`ore_ember_seam_${i + 1}`, seamGeo, matEmber, false));
        seamGeo.dispose();
    }

    // 5. Tertiary Grounded Ore Chips & Oxide Pebbles (Zero floor lift)
    const chipSpecs = [
        { x: 0.25 * S, z: 0.22 * S, r: 0.048 * S, sy: 0.66, ry: 0.4, mat: matIron },
        { x: -0.27 * S, z: 0.18 * S, r: 0.042 * S, sy: 0.62, ry: 1.2, mat: matCleavage },
        { x: -0.22 * S, z: -0.25 * S, r: 0.050 * S, sy: 0.68, ry: 2.1, mat: matIron },
        { x: 0.26 * S, z: -0.20 * S, r: 0.038 * S, sy: 0.60, ry: -0.8, mat: matOxide }
    ];
    for (let i = 0; i < chipSpecs.length; i++) {
        const ch = chipSpecs[i];
        const chipGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(ch.r, {
                wSeg: 7, hSeg: 5, amp: 0.16, freq: 3.0,
                scaleX: 1.15, scaleY: ch.sy, scaleZ: 0.92, seed: 701 + i * 31
            })),
            0.16
        );
        const chipMesh = makeMesh(`ore_chip_${i + 1}`, chipGeo, ch.mat);
        chipMesh.position.set(ch.x, ch.r * ch.sy * 0.88, ch.z);
        chipMesh.rotation.y = ch.ry;
        animGroup.add(chipMesh);
        chipGeo.dispose();
    }

    const pebbleSpecs = [
        { x: 0.08 * S, z: 0.29 * S, r: 0.028 * S },
        { x: -0.06 * S, z: -0.29 * S, r: 0.032 * S },
        { x: 0.30 * S, z: 0.02 * S, r: 0.026 * S }
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const pb = pebbleSpecs[i];
        const pebGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(pb.r, {
                wSeg: 6, hSeg: 4, amp: 0.14, freq: 3.2,
                scaleX: 1.2, scaleY: 0.58, scaleZ: 1.0, seed: 863 + i * 19
            })),
            0.10
        );
        const pebMesh = makeMesh(`ore_pebble_${i + 1}`, pebGeo, matOxide);
        pebMesh.position.set(pb.x, pb.r * 0.52, pb.z);
        pebMesh.rotation.y = i * 1.15;
        animGroup.add(pebMesh);
        pebGeo.dispose();
    }

    // 6. Optional Structure Knob: Forged Splitting Wedge & Brass Assay Tag (Hero Asymmetry)
    if (hasMiningWedge) {
        const wedgeGroup = makeGroup('mining_wedge_assembly');
        wedgeGroup.position.set(L.rCore * 0.34, L.chunkH * 0.72, L.rCore * 0.18);
        wedgeGroup.rotation.set(0.14, -0.32, -0.34);
        animGroup.add(wedgeGroup);

        const wedgePts = [
            [-L.wedgeW * 0.50, L.wedgeH * 0.52],
            [L.wedgeW * 0.50, L.wedgeH * 0.52],
            [L.wedgeW * 0.34, -L.wedgeH * 0.18],
            [L.wedgeW * 0.06, -L.wedgeH * 0.62],
            [-L.wedgeW * 0.06, -L.wedgeH * 0.62],
            [-L.wedgeW * 0.34, -L.wedgeH * 0.18]
        ];
        const wedgeGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(wedgePts, L.wedgeD, 0.004 * S, { axis: 'z', bevelSegments: 2, creaseDeg: 32 }),
            0.20
        );
        wedgeGroup.add(markNamedPart(makeMesh('mining_wedge_blade', wedgeGeo, matCleavage)));
        wedgeGeo.dispose();

        const headGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.wedgeW * 1.24, 0.028 * S, L.wedgeD * 1.32, 0.006 * S, 2, 2.35),
            0.18
        );
        const headMesh = makeMesh('mining_wedge_head', headGeo, matIron);
        headMesh.position.set(0, L.wedgeH * 0.54, 0);
        wedgeGroup.add(headMesh);
        headGeo.dispose();

        const ringPts = [];
        const rRing = 0.022 * S;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([L.wedgeW * 0.42 + Math.cos(a) * rRing, L.wedgeH * 0.28 + Math.sin(a) * rRing, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.005 * S, 16, 6, { closed: true, profile: 'round' });
        wedgeGroup.add(makeMesh('mining_wedge_ring', ringGeo, matBrass));
        ringGeo.dispose();

        const tagCenter = [L.wedgeW * 0.42 + rRing * 1.25, L.wedgeH * 0.28 - rRing * 2.15, L.wedgeD * 0.55];
        makeStrutBetween(
            'mining_tag_link',
            [L.wedgeW * 0.42 + rRing * 0.72, L.wedgeH * 0.28 - rRing * 0.65, 0],
            [tagCenter[0], tagCenter[1] + L.tagH * 0.42, tagCenter[2]],
            0.0045 * S,
            matBrass,
            { embed: 0.008 * S, radialSeg: 6, parent: wedgeGroup }
        );

        const tagGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.004 * S, 2, 2.4),
            0.14
        );
        const tagMesh = markNamedPart(makeMesh('mining_assay_tag', tagGeo, matBrass));
        tagMesh.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
        tagMesh.rotation.set(-0.08, 0.24, 0.12);
        wedgeGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('mining_assay_label', tagMesh, matAssayDecal, [L.tagW * 0.84, L.tagH * 0.80], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        for (const [ri, rx] of [-1, 1].entries()) {
            const riv = makeMesh(`mining_tag_rivet_${ri + 1}`, rivetGeo, matIron);
            riv.position.set(rx * L.tagW * 0.36, L.tagH * 0.32, L.tagD * 0.46);
            tagMesh.add(riv);
        }
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.chunkH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.chunkH * 0.94, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_iron_chunk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}