// Asset: ancient_seafloor_mosaic | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sunken underwater seafloor mosaic medallion with coral reef, amphora, and broken fluted column.

export const meta = {
    id: 'ancient_seafloor_mosaic',
    name: 'Ancient Seafloor Mosaic',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_floor', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['underwater', 'ruin', 'mosaic', 'seafloor', 'coral', 'ancient', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegean_teal', options: ['aegean_teal', 'atlantean_gold', 'abyssal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mosaicDiameter: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        hasSunkenColumn: { type: 'boolean', group: 'structure', default: true },
        coralDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegean Seafloor Mosaic', values: { colorway: 'aegean_teal', accentColor: '', mosaicDiameter: 3.4, hasSunkenColumn: true, coralDensity: 'lush', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sunken Shrine Tile', values: { colorway: 'aegean_teal', accentColor: '', mosaicDiameter: 2.8, hasSunkenColumn: false, coralDensity: 'sparse', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Atlantean Reef', values: { colorway: 'atlantean_gold', accentColor: '', mosaicDiameter: 4.0, hasSunkenColumn: true, coralDensity: 'overgrown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Depths', values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', mosaicDiameter: 3.4, hasSunkenColumn: true, coralDensity: 'overgrown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Golden Medallion', values: { colorway: 'atlantean_gold', accentColor: '#FF9E2C', mosaicDiameter: 3.7, hasSunkenColumn: false, coralDensity: 'lush', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sunken_temple_arch', 'bioluminescent_coral_reef', 'ancient_sea_amphora', 'abyssal_lantern_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegean_teal', 'atlantean_gold', 'abyssal_jade'], 'aegean_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mosaicDiameter = clamp(options.mosaicDiameter, 2.8, 4.0, 3.4);
    const hasSunkenColumn = options.hasSunkenColumn !== undefined ? Boolean(options.hasSunkenColumn) : true;
    const coralDensity = pick(options.coralDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mosaicDiameter, hasSunkenColumn, coralDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegean_teal: {
            sand: '#D8C294', limestone: '#C7C1B2', tile: '#2B6E7D', coral: '#E66A5A',
            coralAlt: '#F09A48', kelp: '#2D7E5D', brass: '#CFA04A', pearl: '#B8ECFF',
            clay: '#B86A48', glow: '#00E5FF', mosaicBg: '#1E5466', mosaicPrimary: '#E8D8B2', mosaicAccent: '#D8A24A'
        },
        atlantean_gold: {
            sand: '#DEC89C', limestone: '#D4CCB8', tile: '#2A4B6E', coral: '#E2744C',
            coralAlt: '#E6B24E', kelp: '#3B8458', brass: '#DFB04F', pearl: '#C8F0FF',
            clay: '#AD6242', glow: '#FF9E2C', mosaicBg: '#1D3754', mosaicPrimary: '#F0DFB8', mosaicAccent: '#E8B54C'
        },
        abyssal_jade: {
            sand: '#899E96', limestone: '#98ADA8', tile: '#215B56', coral: '#D45B8A',
            coralAlt: '#8B68C4', kelp: '#216B62', brass: '#B69454', pearl: '#9CF4E8',
            clay: '#8F6052', glow: '#00E5FF', mosaicBg: '#164240', mosaicPrimary: '#CFE6DC', mosaicAccent: '#48C4B4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegean_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMosaic = mosaicDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        rMosaic,
        rSlab: rMosaic * 1.07,
        rOuter: rMosaic * 1.24,
        baseH: 0.16 * S,
        slabH: 0.15 * S,
        mosaicTopY: 0.27 * S,
        curbH: 0.12 * S,
        curbW: 0.24 * S,
        rCol: 0.24 * S,
        colH: 1.18 * S,
        hasSunkenColumn,
        coralTier: coralDensity === 'overgrown' ? 3 : (coralDensity === 'lush' ? 2 : 1)
    });

    const matSand = makeMat('mat_seafloor_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matLimestone = makeMat('mat_seafloor_limestone', 'stone_mineral', {
        color: pal.limestone, roughness: 0.85, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTile = makeMat('mat_seafloor_tile', 'primary_surface', {
        color: pal.tile, roughness: 0.68, metalness: 0.05, microKind: 'stone'
    });
    const matCoral = makeMat('mat_seafloor_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.54, metalness: 0.02, microKind: 'scales'
    });
    const matCoralAlt = makeMat('mat_seafloor_coral_alt', 'organic_skin', {
        color: pal.coralAlt, roughness: 0.52, metalness: 0.02, microKind: 'scales'
    });
    const matKelp = makeMat('mat_seafloor_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClay = makeMat('mat_seafloor_amphora', 'secondary_trim', {
        color: pal.clay, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matBrass = makeMat('mat_seafloor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPearl = makeMat('mat_seafloor_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.12, metalness: 0.18
    });
    const matGlow = makeMat('mat_seafloor_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegean_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seafloor_sand) matByName.mat_seafloor_sand.color.set(p.sand);
        if (matByName.mat_seafloor_limestone) matByName.mat_seafloor_limestone.color.set(p.limestone);
        if (matByName.mat_seafloor_tile) matByName.mat_seafloor_tile.color.set(p.tile);
        if (matByName.mat_seafloor_coral) matByName.mat_seafloor_coral.color.set(p.coral);
        if (matByName.mat_seafloor_coral_alt) matByName.mat_seafloor_coral_alt.color.set(p.coralAlt);
        if (matByName.mat_seafloor_kelp) matByName.mat_seafloor_kelp.color.set(p.kelp);
        if (matByName.mat_seafloor_amphora) matByName.mat_seafloor_amphora.color.set(p.clay);
        if (matByName.mat_seafloor_brass) matByName.mat_seafloor_brass.color.set(p.brass);
        if (matByName.mat_seafloor_pearl) matByName.mat_seafloor_pearl.color.set(p.pearl);
        if (matByName.mat_seafloor_biolum) {
            matByName.mat_seafloor_biolum.color.set(g);
            setDayEmissive(matByName.mat_seafloor_biolum, g, 0.18);
            setNightEmissive(matByName.mat_seafloor_biolum, g, 1.55);
        }
    });

    // 1. Primary Seafloor Sand Mound & Carved Limestone Mosaic Slab
    const sandBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 0.98, 0],
        [L.rOuter, L.baseH * 0.38],
        [L.rOuter * 0.94, L.baseH * 0.85],
        [L.rSlab * 1.02, L.baseH],
        [0, L.baseH]
    ], 28);
    const sandBase = markNamedPart(makeMesh('seafloor_sand_base', sandBaseGeo, matSand));
    animGroup.add(sandBase);

    const slabBaseY = L.mosaicTopY - L.slabH;
    const slabGeo = makeLatheProfile([
        [0, 0],
        [L.rSlab * 1.03, 0],
        [L.rSlab * 1.01, L.slabH * 0.72],
        [L.rSlab, L.slabH * 0.92],
        [L.rSlab * 0.985, L.slabH],
        [0, L.slabH]
    ], 32);
    const mosaicSlab = markNamedPart(makeMesh('mosaic_limestone_slab', slabGeo, matLimestone));
    mosaicSlab.position.set(0, slabBaseY, 0);
    animGroup.add(mosaicSlab);

    // 2. 512px Circular Seafloor Mosaic Medallion Decal (Tesserae + Maritime Compass)
    const matMosaicDecal = makeCanvasDecal('mat_seafloor_mosaic_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.49;
        ctx2d.fillStyle = pal.mosaicBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        // Outer tesserae mosaic ring
        const tileRings = [
            { r0: rMax * 0.84, r1: rMax * 0.97, count: 36, cA: pal.mosaicPrimary, cB: pal.tile },
            { r0: rMax * 0.72, r1: rMax * 0.82, count: 28, cA: pal.mosaicAccent, cB: pal.mosaicBg },
            { r0: rMax * 0.56, r1: rMax * 0.70, count: 24, cA: pal.tile, cB: pal.mosaicPrimary }
        ];
        for (const ring of tileRings) {
            const step = (Math.PI * 2) / ring.count;
            for (let i = 0; i < ring.count; i++) {
                const a0 = i * step + 0.015;
                const a1 = (i + 1) * step - 0.015;
                ctx2d.fillStyle = i % 2 === 0 ? ring.cA : ring.cB;
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, ring.r1, a0, a1);
                ctx2d.arc(cx, cy, ring.r0, a1, a0, true);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }

        // Inner civilization maritime compass motif
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.55, 0, Math.PI * 2);
        ctx2d.clip();
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.mosaicBg, primaryColor: pal.mosaicPrimary, accentColor: pal.mosaicAccent
        });
        ctx2d.restore();

        // Crisp concentric stone grout lines
        ctx2d.strokeStyle = 'rgba(20, 34, 42, 0.55)';
        ctx2d.lineWidth = 4;
        for (const frac of [0.97, 0.83, 0.71, 0.55]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.10, clipCircle: true });

    mountSurfaceDecal('mosaic_medallion_decal', mosaicSlab, matMosaicDecal, [L.rMosaic * 1.70, L.rMosaic * 1.70], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 3. Inlaid Bronze Bezel Ring & Compass Studs
    const rBezelIn = L.rMosaic * 0.84;
    const rBezelOut = L.rMosaic * 0.92;
    const bezelH = 0.028 * S;
    const bezelGeo = makeLatheProfile([
        [rBezelIn, -0.01 * S],
        [rBezelOut, -0.01 * S],
        [rBezelOut, bezelH * 0.75],
        [rBezelOut - 0.012 * S, bezelH],
        [rBezelIn + 0.012 * S, bezelH],
        [rBezelIn, bezelH * 0.75],
        [rBezelIn, -0.01 * S]
    ], 32);
    const bezelRing = markNamedPart(makeMesh('mosaic_bronze_ring', bezelGeo, matBrass));
    bezelRing.position.set(0, L.mosaicTopY, 0);
    animGroup.add(bezelRing);

    const studGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.032 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.036 * S]
    ], 10);
    const rStudRing = (rBezelIn + rBezelOut) * 0.5;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const stud = makeMesh(`mosaic_compass_stud_${i + 1}`, studGeo, i % 2 === 0 ? matBrass : matPearl);
        stud.position.set(Math.cos(ang) * rStudRing, L.mosaicTopY + bezelH - 0.004 * S, Math.sin(ang) * rStudRing);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Center Ocean Crest Boss, Bioluminescent Rune Ring & Glossy Pearl Core
    const bossGeo = makeLatheProfile([
        [0, -0.01 * S], [0.28 * S, -0.01 * S], [0.26 * S, 0.028 * S],
        [0.18 * S, 0.048 * S], [0.14 * S, 0.056 * S], [0, 0.056 * S]
    ], 20);
    const centerBoss = markNamedPart(makeMesh('mosaic_center_boss', bossGeo, matBrass));
    centerBoss.position.set(0, L.mosaicTopY, 0);
    animGroup.add(centerBoss);

    const runeRingGeo = makeLatheProfile([
        [0.145 * S, 0.022 * S], [0.215 * S, 0.022 * S], [0.210 * S, 0.050 * S],
        [0.150 * S, 0.050 * S], [0.145 * S, 0.022 * S]
    ], 20);
    const centerRuneRing = markNamedPart(makeMesh('mosaic_rune_ring', runeRingGeo, matGlow, false));
    centerRuneRing.position.set(0, L.mosaicTopY, 0);
    animGroup.add(centerRuneRing);

    const pearlGeo = makeSmoothBlob(0.095 * S, { wSeg: 14, hSeg: 10, amp: 0.02, scaleY: 0.72 });
    const centerPearl = markNamedPart(makeMesh('mosaic_center_pearl', pearlGeo, matPearl));
    centerPearl.position.set(0, L.mosaicTopY + 0.068 * S, 0);
    animGroup.add(centerPearl);

    // 5. Segmented Weathered Limestone Curb Stones (8-Block Perimeter Ring)
    const curbBlockLen = (2 * Math.PI * L.rMosaic * 0.99) / 8 * 0.84;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbBlockLen, L.curbH, L.curbW, 0.028 * S, 2, 2.45));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const isChipped = i === 2;
        const curb = makeMesh(`mosaic_curb_stone_${i + 1}`, curbGeo, i % 3 === 0 ? matTile : matLimestone);
        const rPlace = L.rMosaic * 0.985;
        curb.position.set(
            Math.cos(ang) * rPlace,
            L.mosaicTopY + L.curbH * (isChipped ? 0.22 : 0.42),
            Math.sin(ang) * rPlace
        );
        curb.rotation.set(
            (rand() - 0.5) * 0.07 + (isChipped ? 0.14 : 0),
            -ang + Math.PI * 0.5,
            (rand() - 0.5) * 0.06
        );
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 6. Encroaching Seafloor Sand Drifts (Organic Grounding on Rim)
    const driftSpecs = [
        { x: L.rMosaic * 0.78, z: L.rMosaic * 0.54, rx: 0.46 * S, ry: 0.11 * S, rz: 0.34 * S, ryRot: 0.45 },
        { x: -L.rMosaic * 0.82, z: L.rMosaic * 0.44, rx: 0.38 * S, ry: 0.09 * S, rz: 0.30 * S, ryRot: -0.52 },
        { x: 0.12 * S, z: -L.rMosaic * 0.94, rx: 0.52 * S, ry: 0.12 * S, rz: 0.32 * S, ryRot: 0.18 }
    ];
    for (const [idx, d] of driftSpecs.entries()) {
        const dGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: d.rx, scaleY: d.ry, scaleZ: d.rz, seed: 41 + idx * 7 });
        const drift = makeMesh(`seafloor_sand_drift_${idx + 1}`, dGeo, matSand);
        drift.position.set(d.x, L.baseH + d.ry * 0.42, d.z);
        drift.rotation.y = d.ryRot;
        animGroup.add(drift);
    }

    // 7. Sunken Terracotta Amphora (Front-Right Storytelling Prop)
    const amphX = L.rMosaic * 0.62;
    const amphZ = L.rMosaic * 0.52;
    const amphBodyGeo = makeLatheProfile([
        [0, 0], [0.05 * S, 0.02 * S], [0.16 * S, 0.14 * S], [0.19 * S, 0.28 * S],
        [0.14 * S, 0.42 * S], [0.075 * S, 0.50 * S], [0.095 * S, 0.58 * S],
        [0.11 * S, 0.61 * S], [0.068 * S, 0.61 * S], [0.055 * S, 0.52 * S], [0, 0.50 * S]
    ], 16);
    const amphora = markNamedPart(makeMesh('sunken_amphora', amphBodyGeo, matClay));
    amphora.position.set(amphX, L.mosaicTopY + 0.06 * S, amphZ);
    amphora.rotation.set(0.88, -0.62, 0.38);
    animGroup.add(amphora);

    const amphCollarGeo = makeLatheProfile([
        [0.076 * S, 0.47 * S], [0.094 * S, 0.47 * S], [0.094 * S, 0.52 * S], [0.076 * S, 0.52 * S], [0.076 * S, 0.47 * S]
    ], 14);
    const amphCollar = makeMesh('sunken_amphora_collar', amphCollarGeo, matBrass);
    amphCollar.position.copy(amphora.position);
    amphCollar.rotation.copy(amphora.rotation);
    animGroup.add(amphCollar);

    for (const side of [-1, 1]) {
        const hGeo = makeTaperedTube([
            [side * 0.078 * S, 0.52 * S, 0],
            [side * 0.165 * S, 0.48 * S, 0],
            [side * 0.175 * S, 0.36 * S, 0],
            [side * 0.145 * S, 0.28 * S, 0]
        ], 0.020 * S, 10, 7);
        const handle = makeMesh(`sunken_amphora_handle_${side > 0 ? 'l' : 'r'}`, hGeo, matClay);
        handle.position.copy(amphora.position);
        handle.rotation.copy(amphora.rotation);
        animGroup.add(handle);
    }

    // 8. Chunky Vinyl Starfish on Front-Left Curb
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const rad = i % 2 === 0 ? 0.16 * S : 0.068 * S;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.036 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.014 * S });
    const starfish = markNamedPart(makeMesh('seafloor_starfish', starGeo, matCoralAlt));
    starfish.position.set(-L.rMosaic * 0.72, L.mosaicTopY + L.curbH - 0.006 * S, L.rMosaic * 0.66);
    starfish.rotation.set(0.06, 0.42, -0.05);
    animGroup.add(starfish);

    // 9. Optional Hero Asymmetric Broken Sunken Column & Fallen Drum
    let colColliderTarget = null;
    if (L.hasSunkenColumn) {
        const colX = -L.rMosaic * 0.62;
        const colZ = -L.rMosaic * 0.54;
        const colPlinthH = 0.14 * S;
        const colPlinth = markNamedPart(makeMesh(
            'sunken_column_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2.55, colPlinthH, L.rCol * 2.55, 0.028 * S, 2, 2.45)),
            matLimestone
        ));
        colPlinth.position.set(colX, L.mosaicTopY + colPlinthH * 0.5 - 0.015 * S, colZ);
        colPlinth.rotation.y = 0.24;
        animGroup.add(colPlinth);

        const colTorusGeo = makeLatheProfile([
            [0, 0], [L.rCol * 1.24, 0], [L.rCol * 1.28, 0.055 * S], [L.rCol * 1.12, 0.105 * S], [0, 0.105 * S]
        ], 18);
        const colBase = makeMesh('sunken_column_base', colTorusGeo, matLimestone);
        colBase.position.set(colX, L.mosaicTopY + colPlinthH - 0.025 * S, colZ);
        animGroup.add(colBase);

        const shaftBaseY = L.mosaicTopY + colPlinthH + 0.065 * S;
        const shaftGeo = makeLatheProfile([
            [0, 0], [L.rCol * 1.02, 0], [L.rCol * 0.96, L.colH * 0.55],
            [L.rCol * 0.88, L.colH * 0.92], [L.rCol * 0.72, L.colH], [0, L.colH * 0.96]
        ], 18);
        const colShaft = markNamedPart(makeMesh('sunken_column_shaft', shaftGeo, matLimestone));
        colShaft.position.set(colX, shaftBaseY, colZ);
        colShaft.rotation.set(0.04, 0.18, -0.05);
        animGroup.add(colShaft);
        colColliderTarget = colShaft;

        const ribGeo = makeRoundedBox(0.046 * S, L.colH * 0.86, 0.042 * S, 0.012 * S, 1, 2.5);
        for (let r = 0; r < 6; r++) {
            const ang = (r / 6) * Math.PI * 2;
            const rib = makeMesh(`sunken_column_flute_${r + 1}`, ribGeo, matLimestone);
            rib.position.set(
                colX + Math.cos(ang) * L.rCol * 0.90,
                shaftBaseY + L.colH * 0.45,
                colZ + Math.sin(ang) * L.rCol * 0.90
            );
            rib.rotation.set(0.04, -ang, -0.05);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const capCrownGeo = makeSmoothBlob(L.rCol * 0.72, { wSeg: 10, hSeg: 8, amp: 0.16, scaleY: 0.42, seed: 88 });
        const capCrown = makeMesh('sunken_column_fracture', capCrownGeo, matLimestone);
        capCrown.position.set(colX + 0.03 * S, shaftBaseY + L.colH * 0.95, colZ - 0.02 * S);
        capCrown.rotation.set(0.28, 0.35, -0.22);
        animGroup.add(capCrown);

        // Bronze astrolabe band leaning against the column plinth
        const astroGeo = makeLatheProfile([
            [0.24 * S, -0.022 * S], [0.29 * S, -0.022 * S], [0.29 * S, 0.022 * S], [0.24 * S, 0.022 * S], [0.24 * S, -0.022 * S]
        ], 20);
        const astrolabe = markNamedPart(makeMesh('sunken_astrolabe_ring', astroGeo, matBrass));
        astrolabe.position.set(colX + L.rCol * 1.52, L.mosaicTopY + 0.25 * S, colZ + L.rCol * 0.82);
        astrolabe.rotation.set(1.18, 0.45, -0.32);
        animGroup.add(astrolabe);

        // Fallen column drum resting on back-right sand rim
        const drumGeo = makeLatheProfile([
            [0, 0], [L.rCol * 0.92, 0], [L.rCol * 0.90, 0.56 * S], [0, 0.56 * S]
        ], 16);
        const fallenDrum = markNamedPart(makeMesh('sunken_column_fallen_drum', drumGeo, matLimestone));
        fallenDrum.position.set(L.rMosaic * 0.74, L.baseH + L.rCol * 0.56, -L.rMosaic * 0.48);
        fallenDrum.rotation.set(1.52, 0.62, 0.22);
        animGroup.add(fallenDrum);
    }

    // 10. Porous Reef Rock & Coral Clusters (Controlled by coralDensity)
    const reefRockGeo = makeImplicitBlob([
        { op: 'add', a: [-0.24 * S, 0.06 * S, 0], b: [0.20 * S, 0.26 * S, -0.06 * S], r: 0.22 * S },
        { op: 'add', a: [0.16 * S, 0.22 * S, -0.04 * S], b: [0.34 * S, 0.06 * S, 0.10 * S], r: 0.18 * S },
        { op: 'sub', pos: [0.02 * S, 0.14 * S, 0.04 * S], r: 0.10 * S }
    ], { resolution: 18, blend: 0.08 * S, noiseAmp: 0.022 * S, seed: 31 });
    const reefRock = markNamedPart(makeMesh('seafloor_reef_rock', reefRockGeo, matLimestone));
    reefRock.position.set(L.rMosaic * 0.46, L.baseH + 0.02 * S, -L.rMosaic * 0.84);
    reefRock.rotation.y = -0.35;
    animGroup.add(reefRock);

    const coralSites = [
        { x: L.rMosaic * 0.42, z: -L.rMosaic * 0.78, y: L.mosaicTopY + 0.10 * S, mat: matCoral, s: 1.05, minTier: 1 },
        { x: -L.rMosaic * 0.86, z: -L.rMosaic * 0.16, y: L.baseH + 0.05 * S, mat: matCoralAlt, s: 0.92, minTier: 1 },
        { x: L.rMosaic * 0.90, z: 0.08 * S, y: L.baseH + 0.05 * S, mat: matCoral, s: 0.86, minTier: 2 },
        { x: -L.rMosaic * 0.32, z: -L.rMosaic * 0.92, y: L.baseH + 0.06 * S, mat: matCoralAlt, s: 0.98, minTier: 2 },
        { x: -L.rMosaic * 0.76, z: L.rMosaic * 0.56, y: L.baseH + 0.05 * S, mat: matCoral, s: 0.82, minTier: 3 },
        { x: L.rMosaic * 0.24, z: L.rMosaic * 0.94, y: L.baseH + 0.04 * S, mat: matCoralAlt, s: 0.78, minTier: 3 }
    ];

    const tipBudGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
    for (const [ci, site] of coralSites.entries()) {
        if (site.minTier > L.coralTier) continue;
        const sc = site.s * S;
        const mainBranch = makeMesh(
            `coral_branch_${ci + 1}_a`,
            makeTaperedTube([
                [0, -0.04 * sc, 0],
                [0.04 * sc, 0.14 * sc, 0.03 * sc],
                [0.10 * sc, 0.30 * sc, -0.02 * sc]
            ], [0.068 * sc, 0.052 * sc, 0.032 * sc], 8, 7),
            site.mat
        );
        mainBranch.position.set(site.x, site.y, site.z);
        mainBranch.rotation.y = ci * 1.15;
        animGroup.add(mainBranch);

        const subBranch = makeMesh(
            `coral_branch_${ci + 1}_b`,
            makeTaperedTube([
                [0, 0.02 * sc, 0],
                [-0.08 * sc, 0.16 * sc, 0.05 * sc],
                [-0.14 * sc, 0.26 * sc, 0.08 * sc]
            ], [0.052 * sc, 0.040 * sc, 0.026 * sc], 8, 7),
            site.mat
        );
        subBranch.position.set(site.x, site.y, site.z);
        subBranch.rotation.y = ci * 1.15;
        animGroup.add(subBranch);

        // Localized bioluminescent anemone bud at coral crown
        const bud = makeMesh(`coral_biolum_bud_${ci + 1}`, tipBudGeo, matGlow, false);
        const budAng = ci * 1.15;
        bud.position.set(
            site.x + Math.cos(budAng) * 0.06 * sc,
            site.y + 0.31 * sc,
            site.z - Math.sin(budAng) * 0.06 * sc
        );
        animGroup.add(bud);
    }
    tipBudGeo.dispose();

    // 11. Swaying Ribbon Kelp Fronds & Scattered Sea Pebbles
    const kelpCount = L.coralTier === 3 ? 6 : (L.coralTier === 2 ? 4 : 2);
    const kelpAngles = [-2.45, -0.82, 0.36, 2.38, -1.62, 1.32];
    for (let k = 0; k < kelpCount; k++) {
        const ang = kelpAngles[k];
        const rPlace = L.rMosaic * (1.03 + (k % 2) * 0.08);
        const kh = (0.48 + (k % 3) * 0.14) * S;
        const kelpGeo = makeTaperedTube([
            [0, -0.04 * S, 0],
            [0.05 * S, kh * 0.35, 0.03 * S],
            [-0.04 * S, kh * 0.72, -0.02 * S],
            [0.06 * S, kh, 0.04 * S]
        ], [0.048 * S, 0.054 * S, 0.038 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] });
        const kelp = makeMesh(`seafloor_kelp_${k + 1}`, kelpGeo, matKelp);
        kelp.position.set(Math.cos(ang) * rPlace, L.baseH, Math.sin(ang) * rPlace);
        kelp.rotation.y = -ang;
        animGroup.add(kelp);
    }

    const pebbleGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05 });
    const pebbleCoords = [
        [L.rMosaic * 0.96, L.rMosaic * 0.32],
        [-L.rMosaic * 0.94, L.rMosaic * 0.28],
        [-L.rMosaic * 0.18, L.rMosaic * 1.02],
        [L.rMosaic * 0.14, -L.rMosaic * 1.04],
        [-L.rMosaic * 0.98, -L.rMosaic * 0.44]
    ];
    const pebbleLimit = L.coralTier === 1 ? 3 : 5;
    for (let p = 0; p < pebbleLimit; p++) {
        const [px, pz] = pebbleCoords[p];
        const peb = makeMesh(`seafloor_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matLimestone : matTile);
        peb.position.set(px, L.baseH + 0.015 * S, pz);
        peb.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 12. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.mosaicTopY, L.rSlab * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.mosaicTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.mosaicTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider([sandBase, mosaicSlab], { name: 'col_mosaic_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (colColliderTarget) {
        addAutoCollider(colColliderTarget, { name: 'col_sunken_column', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}