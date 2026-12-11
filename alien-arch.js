// Asset: alien_arch | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Organic porous exoplanet stone arch with brushed xenometal ribs, rune tablets, and pulsing bioluminescent crystals.
export const meta = {
    id: 'alien_arch',
    name: 'Alien Exoplanet Bio-Stone Arch',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'arch', 'portal', 'bioluminescent', 'rock', 'ruin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_biolum', options: ['obsidian_biolum', 'amethyst_basalt', 'ochre_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.4, step: 0.4 },
        archHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        hasCrystalSpires: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Biolum Arch',
            values: { colorway: 'obsidian_biolum', accentColor: '', archSpan: 3.6, archHeight: 4.2, hasCrystalSpires: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Xeno Gate',
            values: { colorway: 'ochre_xeno', accentColor: '', archSpan: 2.8, archHeight: 3.4, hasCrystalSpires: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Amethyst Monolith',
            values: { colorway: 'amethyst_basalt', accentColor: '', archSpan: 4.4, archHeight: 5.0, hasCrystalSpires: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nocturnal Resonance Arch',
            values: { colorway: 'obsidian_biolum', accentColor: '#00E5FF', archSpan: 3.6, archHeight: 4.4, hasCrystalSpires: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Eroded Fossil Arch',
            values: { colorway: 'ochre_xeno', accentColor: '#FF3B6B', archSpan: 4.0, archHeight: 3.8, hasCrystalSpires: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'alien_spore_tree', 'alien_monolith_beacon', 'alien_rover_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_biolum', 'amethyst_basalt', 'ochre_xeno'], 'obsidian_biolum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.8, 4.4, 3.6);
    const archHeight = clamp(options.archHeight, 3.4, 5.0, 4.2);
    const hasCrystalSpires = options.hasCrystalSpires !== undefined ? Boolean(options.hasCrystalSpires) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasCrystalSpires, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_biolum: {
            stone: '#485060', regolith: '#363C4A', trim: '#2A303C',
            metal: '#8FA2B8', flora: '#3BA89A', fernBase: '#1F6B68', fernTip: '#5CE6D2',
            glow: '#00E5FF'
        },
        amethyst_basalt: {
            stone: '#5B4E6E', regolith: '#3E364D', trim: '#2E263B',
            metal: '#B5A6C8', flora: '#8F5AC8', fernBase: '#4B2B78', fernTip: '#D28CFF',
            glow: '#FF3B6B'
        },
        ochre_xeno: {
            stone: '#8B6852', regolith: '#694B3A', trim: '#463228',
            metal: '#C4A478', flora: '#4A9C6D', fernBase: '#2E694C', fernTip: '#8CE08A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_biolum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = archSpan * S;
    const heightH = archHeight * S;
    const plinthH = 0.24 * S;
    const terraceH = 0.14 * S;
    const terraceTopY = plinthH + terraceH - 0.02 * S;
    const pillarHalfX = spanW * 0.44;
    const rPillarBase = 0.58 * S;
    const rArchCrown = 0.44 * S;
    const archApexY = terraceTopY + heightH;

    const L = strictLayout({
        S,
        spanW,
        heightH,
        plinthW: spanW + 2.35 * S,
        plinthH,
        plinthD: 2.95 * S,
        terraceW: spanW + 1.88 * S,
        terraceH,
        terraceD: 2.48 * S,
        terraceTopY,
        pillarHalfX,
        rPillarBase,
        rArchCrown,
        archApexY,
        archClearH: heightH - rArchCrown * 1.15,
        buttressW: 0.96 * S,
        buttressH: 1.05 * S,
        buttressD: 1.24 * S
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRegolith = makeMat('mat_arch_regolith', 'stone_mineral', {
        color: pal.regolith, roughness: 0.92, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_arch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matFlora = makeMat('mat_arch_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.44, metalness: 0.04
    });
    const matCrystal = makeMat('mat_arch_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.68, 1.32] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_arch_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide
    });

    const glyphMat = makeCanvasDecal('mat_arch_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: glowHex
        });
        ctx2d.save();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.moveTo(w * 0.24, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, {
        width: 512, height: 512, roughness: 0.30, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_biolum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_regolith) matByName.mat_arch_regolith.color.set(p.regolith);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_metal) matByName.mat_arch_metal.color.set(p.metal);
        if (matByName.mat_arch_flora) matByName.mat_arch_flora.color.set(p.flora);
        if (matByName.mat_arch_crystal) {
            matByName.mat_arch_crystal.color.set(g);
            setDayEmissive(matByName.mat_arch_crystal, g, 0.35);
            setNightEmissive(matByName.mat_arch_crystal, g, 1.55);
        }
        if (matByName.mat_arch_glyph_decal) {
            setDayEmissive(matByName.mat_arch_glyph_decal, g, 0.28);
            setNightEmissive(matByName.mat_arch_glyph_decal, g, 1.15);
        }
    });

    // 1. Stepped Exoplanet Diorama Plinth & Walkway Stones
    const plinthBase = markNamedPart(makeMesh(
        'arch_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35, 0.94),
        matRegolith
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTerrace = markNamedPart(makeMesh(
        'arch_plinth_terrace',
        makeRoundedBox(L.terraceW, L.terraceH, L.terraceD, 0.06 * S, 2, 2.4, 0.95),
        matStone
    ));
    plinthTerrace.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTerrace);

    for (let i = 0; i < 3; i++) {
        const fz = (-0.72 + i * 0.72) * S;
        const fx = (i === 1 ? 0.04 : -0.05) * S;
        const fw = (1.18 - Math.abs(i - 1) * 0.14) * S;
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.07 * S, 0.52 * S, 0.025 * S, 2, 2.45));
        const flag = makeMesh(`arch_walkway_stone_${i + 1}`, flagGeo, matTrim);
        flag.position.set(fx, L.terraceTopY + 0.02 * S, fz);
        flag.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(flag);
    }

    // 2. Primary Organic Porous Alien Arch (Implicit Metaball Sculpt)
    const y0 = L.terraceTopY - 0.06 * S;
    const h = L.heightH;
    const px = L.pillarHalfX;
    const archPrims = [
        // Left flared pillar & sweeping shoulder
        { op: 'add', a: [px * 1.06, y0, 0.02 * S], b: [px * 0.96, y0 + h * 0.44, 0], r: [L.rPillarBase * 1.15, L.rPillarBase * 0.88] },
        { op: 'add', a: [px * 0.96, y0 + h * 0.44, 0], b: [px * 0.62, y0 + h * 0.84, -0.03 * S], r: [L.rPillarBase * 0.86, L.rArchCrown * 1.08] },
        // Right flared pillar & sweeping shoulder
        { op: 'add', a: [-px * 1.06, y0, -0.02 * S], b: [-px * 0.94, y0 + h * 0.46, 0], r: [L.rPillarBase * 1.12, L.rPillarBase * 0.86] },
        { op: 'add', a: [-px * 0.94, y0 + h * 0.46, 0], b: [-px * 0.60, y0 + h * 0.82, 0.02 * S], r: [L.rPillarBase * 0.84, L.rArchCrown * 1.02] },
        // Crown bridge spanning the top
        { op: 'add', a: [px * 0.62, y0 + h * 0.84, -0.03 * S], b: [0.06 * S, y0 + h * 0.98, 0], r: [L.rArchCrown * 1.05, L.rArchCrown * 0.96] },
        { op: 'add', a: [0.06 * S, y0 + h * 0.98, 0], b: [-px * 0.60, y0 + h * 0.82, 0.02 * S], r: [L.rArchCrown * 0.96, L.rArchCrown * 1.02] },
        // Asymmetric alien horn spur on left (+X) upper shoulder
        { op: 'add', a: [px * 0.72, y0 + h * 0.80, -0.04 * S], b: [px * 1.14, y0 + h * 1.12, -0.10 * S], r: [0.34 * S, 0.14 * S] },
        // Secondary smaller counter-spur on right (-X) mid-shoulder
        { op: 'add', a: [-px * 0.84, y0 + h * 0.66, 0.04 * S], b: [-px * 1.12, y0 + h * 0.82, 0.08 * S], r: [0.24 * S, 0.11 * S] },
        // Wind-eroded alien pores carved out of upper flanks
        { op: 'sub', pos: [px * 0.82, y0 + h * 0.56, 0.36 * S], r: 0.24 * S },
        { op: 'sub', pos: [-px * 0.78, y0 + h * 0.60, -0.34 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.0, y0 + h * 0.52, 0], r: Math.min(px * 0.62, h * 0.36) }
    ];
    const rawArchGeo = makeImplicitBlob(archPrims, {
        resolution: lodSeg(26, 18), blend: 0.24 * S, noiseAmp: 0.028 * S, noiseFreq: 1.7, creaseAO: 0.22, seed: 41
    });
    const archGeo = bakeConvexEdgeHighlight(makeFaceted(rawArchGeo));
    const archBody = markNamedPart(makeMesh('alien_arch_body', archGeo, matStone));
    animGroup.add(archBody);

    // 3. Secondary Massing — Anchor Buttresses, Xenometal Ribs & Bioluminescent Veins
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, L.buttressH, L.buttressD, 0.06 * S, 2, 2.45, 0.86));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW + 0.08 * S, 0.14 * S, L.buttressD + 0.08 * S, 0.03 * S, 2, 2.5));
    const buttresses = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.pillarHalfX * 1.04);
        const buttress = markNamedPart(makeMesh(`arch_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(bx, L.terraceTopY + L.buttressH * 0.5 - 0.03 * S, 0);
        animGroup.add(buttress);
        buttresses[tag] = buttress;

        const collarLow = makeMesh(`arch_collar_low_${tag}`, collarGeo, matMetal);
        collarLow.position.set(bx, L.terraceTopY + 0.18 * S, 0);
        const collarMid = makeMesh(`arch_collar_mid_${tag}`, makeRoundedBox(L.buttressW * 0.90, 0.12 * S, L.buttressD * 0.90, 0.025 * S, 2, 2.5), matMetal);
        collarMid.position.set(bx, L.terraceTopY + L.buttressH * 0.74, 0);
        animGroup.add(collarLow, collarMid);

        // Diagonal xenometal brace struts anchoring pillar to terrace
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `arch_anchor_strut_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [bx, L.terraceTopY + L.buttressH * 0.72, sz * L.buttressD * 0.36],
                [bx + sgn * 0.16 * S, L.terraceTopY + 0.04 * S, sz * (L.buttressD * 0.64)],
                [0.055 * S, 0.075 * S],
                matMetal,
                { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Bioluminescent conduit vein curving up the inner pillar face
        const veinPts = [
            [sgn * (L.pillarHalfX * 0.66), L.terraceTopY + 0.18 * S, 0],
            [sgn * (L.pillarHalfX * 0.62), L.terraceTopY + L.heightH * 0.42, 0.06 * S],
            [sgn * (L.pillarHalfX * 0.42), L.terraceTopY + L.heightH * 0.74, 0.04 * S],
            [sgn * (0.28 * S), L.archApexY - L.rArchCrown * 0.62, 0]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.055 * S, 0.045 * S, 0.038 * S, 0.032 * S], lodSeg(16, 10), 8);
        animGroup.add(makeMesh(`arch_bio_vein_${tag}`, veinGeo, matCrystal, false));
    }
    buttressGeo.dispose();
    collarGeo.dispose();

    // 5 Segmented Xenometal Spine Ribs straddling the upper arch curve
    for (let i = 0; i < 5; i++) {
        const u = (i - 2) / 2;
        const ang = u * 0.78;
        const rx = Math.sin(ang) * (L.pillarHalfX * 0.88);
        const ry = L.terraceTopY + L.heightH * (0.98 - u * u * 0.14);
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, L.rArchCrown * 2.15, 0.03 * S, 2, 2.5));
        const rib = makeMesh(`arch_spine_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(rx, ry, 0);
        rib.rotation.z = -ang * 0.72;
        animGroup.add(rib);
    }

    // Keystone Resonator Housing at Arch Apex
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, L.rArchCrown * 2.28, 0.05 * S, 2, 2.45));
    const keystone = markNamedPart(makeMesh('arch_keystone_housing', keystoneGeo, matTrim));
    keystone.position.set(0.02 * S, L.archApexY - 0.04 * S, 0);
    animGroup.add(keystone);

    const keystoneLensGeo = makeLatheProfile([
        [0, -0.06 * S], [0.16 * S, -0.05 * S], [0.20 * S, 0], [0.16 * S, 0.05 * S], [0, 0.06 * S]
    ], lodSeg(16, 10));
    for (const sz of [-1, 1]) {
        const lens = makeMesh(`arch_keystone_lens_${sz > 0 ? 'f' : 'b'}`, keystoneLensGeo, matCrystal, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(0.02 * S, L.archApexY - 0.04 * S, sz * (L.rArchCrown * 1.15));
        animGroup.add(lens);
    }
    keystoneLensGeo.dispose();

    // 4. Recessed Alien Rune Tablets (Front +Z on Left Buttress, Rear -Z on Right Buttress)
    const tabletGeo = makeRecessedPanel(0.54 * S, 0.64 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.015 * S);
    const frontTablet = markNamedPart(makeMesh('arch_rune_tablet_front', tabletGeo, matMetal));
    frontTablet.position.set(L.pillarHalfX * 1.04, L.terraceTopY + L.buttressH * 0.50, L.buttressD * 0.50 + 0.03 * S);
    animGroup.add(frontTablet);
    mountSurfaceDecal('arch_glyph_front', frontTablet, glyphMat, [0.38 * S, 0.46 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const rearTablet = markNamedPart(makeMesh('arch_rune_tablet_rear', tabletGeo, matMetal));
    rearTablet.position.set(-L.pillarHalfX * 1.04, L.terraceTopY + L.buttressH * 0.50, -(L.buttressD * 0.50 + 0.03 * S));
    rearTablet.rotation.y = Math.PI;
    animGroup.add(rearTablet);
    mountSurfaceDecal('arch_glyph_rear', rearTablet, glyphMat, [0.38 * S, 0.46 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });
    tabletGeo.dispose();

    // 5. Flanking Bioluminescent Beacon Pods (Front-Right & Rear-Left for 4-view balance)
    const beaconCapGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0.02 * S], [0.18 * S, 0.12 * S], [0.13 * S, 0.24 * S], [0, 0.28 * S]
    ], lodSeg(14, 10));
    const beaconCoreGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0.04 * S], [0.11 * S, 0.14 * S], [0.07 * S, 0.22 * S], [0, 0.25 * S]
    ], lodSeg(12, 8));
    for (const [bTag, bx, bz] of [
        ['fr', -(L.pillarHalfX * 1.04 + 0.52 * S), 0.58 * S],
        ['bl', L.pillarHalfX * 1.04 + 0.52 * S, -0.58 * S]
    ]) {
        const clampedX = clamp(bx, -(L.terraceW * 0.5 - 0.24 * S), L.terraceW * 0.5 - 0.24 * S, bx);
        const clampedZ = clamp(bz, -(L.terraceD * 0.5 - 0.24 * S), L.terraceD * 0.5 - 0.24 * S, bz);
        const ped = makeMesh(`arch_beacon_ped_${bTag}`, makeRoundedBox(0.32 * S, 0.34 * S, 0.32 * S, 0.04 * S, 2, 2.45, 0.85), matTrim);
        ped.position.set(clampedX, L.terraceTopY + 0.15 * S, clampedZ);
        const glowBulb = makeMesh(`arch_beacon_bulb_${bTag}`, beaconCoreGeo, matCrystal, false);
        glowBulb.position.set(clampedX, L.terraceTopY + 0.30 * S, clampedZ);
        const cap = makeMesh(`arch_beacon_cap_${bTag}`, beaconCapGeo, matMetal);
        cap.position.set(clampedX, L.terraceTopY + 0.50 * S, clampedZ);
        animGroup.add(ped, glowBulb, cap);
    }
    beaconCapGeo.dispose();
    beaconCoreGeo.dispose();

    // 6. Grounded Exoplanet Scatter Boulders & Alpha-Cutout Alien Ferns (Explicit Non-Overlapping Footprints)
    const boulderSpecs = [
        [L.pillarHalfX * 1.04 + 0.58 * S, 0.62 * S, 0.26 * S, 1.25, 0.72, 1.05],
        [-(L.pillarHalfX * 1.04 + 0.56 * S), -0.62 * S, 0.28 * S, 1.18, 0.78, 1.12],
        [L.pillarHalfX * 0.52, -0.82 * S, 0.20 * S, 1.30, 0.65, 0.95],
        [-L.pillarHalfX * 0.56, 0.84 * S, 0.22 * S, 1.15, 0.68, 1.10]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, bz, rB, sx, sy, sz] = boulderSpecs[i];
        const cx = clamp(bx, -(L.terraceW * 0.5 - rB * sx - 0.04 * S), L.terraceW * 0.5 - rB * sx - 0.04 * S, bx);
        const cz = clamp(bz, -(L.terraceD * 0.5 - rB * sz - 0.04 * S), L.terraceD * 0.5 - rB * sz - 0.04 * S, bz);
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 70 + i * 13
        })));
        const boulder = makeMesh(`exo_boulder_${i + 1}`, bGeo, matStone);
        boulder.position.set(cx, L.terraceTopY + rB * sy * 0.42, cz);
        boulder.rotation.y = i * 1.15;
        animGroup.add(boulder);
    }

    for (const [fTag, fx, fz] of [
        ['l', L.pillarHalfX * 0.66, 0.76 * S],
        ['r', -L.pillarHalfX * 0.66, -0.76 * S]
    ]) {
        const fern = makeGroundFoliageClump(`exo_fern_${fTag}`, matFern, {
            blades: 7, width: 0.48 * S, height: 0.42 * S, tiltDeg: 32
        });
        fern.position.set(fx, L.terraceTopY - 0.01 * S, fz);
        animGroup.add(fern);
    }

    // 7. Structure Knob — Bioluminescent Crystal Spires, Alien Spore Caps & Suspended Resonance Core
    if (hasCrystalSpires) {
        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.13 * S, 0.06 * S], [0.16 * S, 0.42 * S], [0.11 * S, 0.84 * S], [0, 1.08 * S]
        ], 6));
        const crystalPlacements = [
            // Left outer crystal cluster (3 asymmetric spires)
            ['l_1', L.pillarHalfX * 1.04 + 0.52 * S, 0.10 * S, 1.15, 0.10, -0.26],
            ['l_2', L.pillarHalfX * 1.04 + 0.70 * S, -0.14 * S, 0.78, -0.18, -0.40],
            ['l_3', L.pillarHalfX * 1.04 + 0.46 * S, 0.34 * S, 0.62, 0.24, -0.18],
            // Right outer crystal cluster (2 asymmetric spires)
            ['r_1', -(L.pillarHalfX * 1.04 + 0.54 * S), -0.08 * S, 0.96, -0.12, 0.30],
            ['r_2', -(L.pillarHalfX * 1.04 + 0.68 * S), 0.18 * S, 0.66, 0.22, 0.42]
        ];
        for (const [cTag, cxRaw, czRaw, cScale, rx, rz] of crystalPlacements) {
            const cx = clamp(cxRaw, -(L.terraceW * 0.5 - 0.18 * S), L.terraceW * 0.5 - 0.18 * S, cxRaw);
            const cz = clamp(czRaw, -(L.terraceD * 0.5 - 0.18 * S), L.terraceD * 0.5 - 0.18 * S, czRaw);
            const cMesh = markNamedPart(makeMesh(`arch_crystal_${cTag}`, crystalGeo, matCrystal));
            cMesh.position.set(cx, L.terraceTopY - 0.04 * S, cz);
            cMesh.scale.set(cScale, cScale, cScale);
            cMesh.rotation.set(rx, rand() * Math.PI, rz);
            animGroup.add(cMesh);
        }
        crystalGeo.dispose();

        // Alien Spore-Cap Fungi Cluster on Rear-Right Terrace (rich back_34 & top_down silhouette)
        const sporeSpecs = [
            ['1', -L.pillarHalfX * 0.88, -0.82 * S, 0.54 * S, 0.26 * S],
            ['2', -L.pillarHalfX * 0.64, -0.92 * S, 0.38 * S, 0.19 * S],
            ['3', L.pillarHalfX * 0.86, 0.86 * S, 0.42 * S, 0.21 * S]
        ];
        for (const [sTag, sxRaw, szRaw, stemH, rCap] of sporeSpecs) {
            const sx = clamp(sxRaw, -(L.terraceW * 0.5 - rCap - 0.04 * S), L.terraceW * 0.5 - rCap - 0.04 * S, sxRaw);
            const sz = clamp(szRaw, -(L.terraceD * 0.5 - rCap - 0.04 * S), L.terraceD * 0.5 - rCap - 0.04 * S, szRaw);
            const stemPts = [
                [sx, L.terraceTopY - 0.02 * S, sz],
                [sx + 0.04 * S, L.terraceTopY + stemH * 0.55, sz - 0.03 * S],
                [sx + 0.02 * S, L.terraceTopY + stemH, sz]
            ];
            animGroup.add(makeMesh(`exo_spore_stem_${sTag}`, makeTaperedTube(stemPts, [0.065 * S, 0.045 * S, 0.035 * S], 8, 8), matTrim));
            const capMesh = makeMesh(`exo_spore_cap_${sTag}`, makeSmoothBlob(rCap, {
                wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.15, seed: 110 + Number(sTag) * 19
            }), matFlora);
            capMesh.position.set(sx + 0.02 * S, L.terraceTopY + stemH + rCap * 0.12, sz);
            animGroup.add(capMesh);
        }

        // Suspended Resonance Energy Core tucked beneath the keystone
        const coreY = L.archApexY - L.rArchCrown * 1.48;
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.02 * S, coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
        });
        const coreGeo = makeFaceted(makeLatheProfile([
            [0, -0.34 * S], [0.17 * S, 0], [0, 0.34 * S]
        ], 6));
        const coreMesh = markNamedPart(makeMesh('arch_energy_core', coreGeo, matCrystal, false));
        coreMesh.userData.allowFloat = true;
        corePivot.add(coreMesh);

        const ringPts = [];
        const rRing = 0.30 * S;
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
        }
        const coreRing = makeMesh('arch_core_ring', makeTaperedTube(ringPts, 0.028 * S, 20, 8, { closed: true }), matMetal, false);
        coreRing.rotation.x = 0.42;
        coreRing.userData.allowFloat = true;
        corePivot.add(coreRing);
    }

    // 8. Standard Hardware Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.terraceTopY, L.plinthD * 0.44], [0, 0, 0], {
        accepts: ['character_npc', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0.02 * S, L.archApexY + 0.18 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('portal_center', animGroup, [0, L.terraceTopY + L.archClearH * 0.5, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'pickup']
    });

    // Walkthrough-safe colliders (plinth + left/right pillars + upper lintel)
    addCollider({
        name: 'col_arch_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.terraceTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.terraceTopY * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup,
        center: [L.pillarHalfX, L.terraceTopY + L.heightH * 0.45, 0],
        halfExtents: [L.rPillarBase * 1.15, L.heightH * 0.45, L.buttressD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup,
        center: [-L.pillarHalfX, L.terraceTopY + L.heightH * 0.45, 0],
        halfExtents: [L.rPillarBase * 1.15, L.heightH * 0.45, L.buttressD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup,
        center: [0, L.archApexY - L.rArchCrown * 0.45, 0],
        halfExtents: [L.pillarHalfX + L.rPillarBase * 0.5, L.rArchCrown * 1.1, L.rArchCrown * 1.25],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}