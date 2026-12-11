// Asset: stylized_volcano | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi volcanic caldera diorama on stepped basalt plinth with concave lava rivers,
// asymmetric parasitic side vent, hexagonal basalt outcrops, ember rune monolith, obsidian crystals, and vinyl smoke plume.

export const meta = {
    id: 'stylized_volcano',
    name: 'Stylized Volcanic Caldera',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'emissive_lava', 'equippable_sockets'],
    sceneTags: ['volcano', 'lava', 'caldera', 'mountain', 'volcanic', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'ashen_sulfur', 'frost_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        peakHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.3 },
        craterWidth: { type: 'number', group: 'proportion', default: 1.2, min: 0.85, max: 1.65, step: 0.2 },
        hasPlumeAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Ember Peak', values: { colorway: 'obsidian_ember', accentColor: '', peakHeight: 3.6, craterWidth: 1.2, hasPlumeAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Ash Cone', values: { colorway: 'ashen_sulfur', accentColor: '', peakHeight: 2.8, craterWidth: 0.85, hasPlumeAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Magma Spire', values: { colorway: 'obsidian_ember', accentColor: '', peakHeight: 4.6, craterWidth: 1.65, hasPlumeAndCrystals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Eruption', values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', peakHeight: 3.9, craterWidth: 1.25, hasPlumeAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Basalt Caldera', values: { colorway: 'frost_basalt', accentColor: '#00E5FF', peakHeight: 3.2, craterWidth: 1.45, hasPlumeAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_lava_golem', 'basalt_magma_bridge', 'volcanic_crystal_cluster', 'fire_drake_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'ashen_sulfur', 'frost_basalt'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peakHeight = clamp(options.peakHeight, 2.8, 4.6, 3.6);
    const craterWidth = clamp(options.craterWidth, 0.85, 1.65, 1.2);
    const hasPlumeAndCrystals = options.hasPlumeAndCrystals !== undefined ? Boolean(options.hasPlumeAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, peakHeight, craterWidth, hasPlumeAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: {
            basalt: '#3F434D', ash: '#545863', crust: '#6B463B',
            obsidian: '#222630', smoke: '#8E939E', magma: '#FF6A1A', ember: '#FFB347'
        },
        ashen_sulfur: {
            basalt: '#565550', ash: '#6D695E', crust: '#8A7648',
            obsidian: '#2B2B28', smoke: '#A8A496', magma: '#FF9E2C', ember: '#FFE066'
        },
        frost_basalt: {
            basalt: '#4A5666', ash: '#687687', crust: '#C9D6E3',
            obsidian: '#1F2C3D', smoke: '#B8C8D8', magma: '#00D4FF', ember: '#80F2FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const rPlinth = 3.25 * S;
    const plinthH = 0.34 * S;
    const rConeBase = 2.55 * S;
    const coneH = peakHeight * S;
    const rCrater = (craterWidth * 0.5) * S;
    const craterFloorY = plinthH + coneH - 0.42 * S;
    const sideVentX = 1.38 * S;
    const sideVentZ = 0.86 * S;
    const sideVentH = Math.min(coneH * 0.46, 1.68 * S);
    const sideVentTopY = plinthH + sideVentH - 0.04 * S;

    const L = strictLayout({
        S, rPlinth, plinthH, rConeBase, coneH, rCrater, craterFloorY,
        sideVentX, sideVentZ, sideVentH, sideVentTopY,
        hasPlumeAndCrystals: hasPlumeAndCrystals ? 1 : 0
    });

    const matBasalt = makeMat('mat_volcano_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.50
    });
    const matAsh = makeMat('mat_volcano_ash', 'primary_surface', {
        color: pal.ash, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.54
    });
    const matCrust = makeMat('mat_volcano_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.76, metalness: 0.04,
        microKind: 'stone', aoBottom: 0.56
    });
    const matObsidian = makeMat('mat_volcano_obsidian', 'metal_hardware', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.46,
        hdrMetalness: 0.82, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matSmoke = makeMat('mat_volcano_smoke', 'cloth_accent', {
        color: pal.smoke, roughness: 0.54, metalness: 0.02, aoBottom: 0.62
    });
    const matMagma = makeMat('mat_volcano_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.18, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.65 : 0.60,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.60,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_volcano_basalt) matByName.mat_volcano_basalt.color.set(p.basalt);
        if (matByName.mat_volcano_ash) matByName.mat_volcano_ash.color.set(p.ash);
        if (matByName.mat_volcano_crust) matByName.mat_volcano_crust.color.set(p.crust);
        if (matByName.mat_volcano_obsidian) matByName.mat_volcano_obsidian.color.set(p.obsidian);
        if (matByName.mat_volcano_smoke) matByName.mat_volcano_smoke.color.set(p.smoke);
        if (matByName.mat_volcano_magma) {
            matByName.mat_volcano_magma.color.set(mHex);
            setDayEmissive(matByName.mat_volcano_magma, mHex, 0.60);
            setNightEmissive(matByName.mat_volcano_magma, mHex, 1.65);
        }
    });

    const evalConeRadius = (t) => {
        const clamped = Math.max(0, Math.min(1, t));
        const concave = Math.pow(1 - clamped, 1.38);
        return L.rCrater + (L.rConeBase - L.rCrater) * concave;
    };

    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.08 * S],
        [L.rPlinth * 0.98, L.plinthH * 0.68],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('volcano_plinth', bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, 28, null, 42)), matAsh));
    animGroup.add(plinth);

    const collarPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rConeBase + 0.24 * S, L.plinthH - 0.02 * S],
        [L.rConeBase + 0.18 * S, L.plinthH + 0.14 * S],
        [L.rConeBase + 0.04 * S, L.plinthH + 0.22 * S],
        [0, L.plinthH + 0.22 * S]
    ];
    const baseCollar = markNamedPart(makeMesh('volcano_base_collar', makeLatheProfile(collarPts, 24, null, 38), matCrust));
    animGroup.add(baseCollar);

    const coneBaseY = L.plinthH - 0.04 * S;
    const conePts = [[0, coneBaseY], [L.rConeBase, coneBaseY]];
    for (let i = 1; i <= 9; i++) {
        const t = i / 10;
        const r = evalConeRadius(t);
        const y = coneBaseY + t * L.coneH;
        conePts.push([r, y]);
    }
    conePts.push([L.rCrater + 0.14 * S, coneBaseY + L.coneH - 0.05 * S]);
    conePts.push([L.rCrater + 0.06 * S, coneBaseY + L.coneH + 0.04 * S]);
    conePts.push([L.rCrater * 0.86, coneBaseY + L.coneH + 0.03 * S]);
    conePts.push([L.rCrater * 0.72, coneBaseY + L.coneH - 0.16 * S]);
    conePts.push([L.rCrater * 0.56, L.craterFloorY]);
    conePts.push([0, L.craterFloorY]);

    const coneGeo = bakeConvexEdgeHighlight(makeLatheProfile(conePts, 26, null, 36));
    const coneMesh = markNamedPart(makeMesh('volcano_cone_main', coneGeo, matBasalt));
    animGroup.add(coneMesh);

    const magmaPts = [
        [0, L.craterFloorY - 0.03 * S],
        [L.rCrater * 0.76, L.craterFloorY - 0.03 * S],
        [L.rCrater * 0.78, L.craterFloorY + 0.10 * S],
        [L.rCrater * 0.48, L.craterFloorY + 0.17 * S],
        [0, L.craterFloorY + 0.19 * S]
    ];
    const magmaPool = markNamedPart(makeMesh('volcano_magma_pool', makeLatheProfile(magmaPts, 20), matMagma, false));
    animGroup.add(magmaPool);

    const rimRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.78, scaleZ: 1.05 })));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.22;
        if (Math.abs(ang - 2.25) < 0.28 || Math.abs(ang - 5.35) < 0.28) continue;
        const rPlace = L.rCrater + 0.01 * S;
        const rimChunk = makeMesh(`crater_rim_rock_${i + 1}`, rimRockGeo, i % 2 === 0 ? matBasalt : matCrust);
        rimChunk.position.set(Math.cos(ang) * rPlace, coneBaseY + L.coneH - 0.02 * S, Math.sin(ang) * rPlace);
        rimChunk.rotation.set((rand() - 0.5) * 0.22, -ang, (rand() - 0.5) * 0.22);
        const sVar = 0.85 + (i % 3) * 0.16;
        rimChunk.scale.set(sVar, sVar * 0.9, sVar);
        animGroup.add(rimChunk);
    }
    rimRockGeo.dispose();

    const buttressAngles = [0.18, 1.18, 2.68, 3.62, 4.55, 5.88];
    for (let b = 0; b < buttressAngles.length; b++) {
        const ang = buttressAngles[b];
        const pts = [];
        const rads = [];
        const maxT = 0.76 + (b % 2) * 0.10;
        for (let k = 0; k <= 5; k++) {
            const t = (k / 5) * maxT;
            const r = evalConeRadius(t) - 0.06 * S;
            const y = coneBaseY + t * L.coneH + (k === 0 ? 0.08 * S : 0);
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
            rads.push((0.34 - t * 0.22) * S);
        }
        const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(pts, rads, 10, 7, { normalHint: [0, 1, 0], capEnds: true })));
        const ribMesh = makeMesh(`volcano_buttress_${b + 1}`, ribGeo, b % 2 === 0 ? matBasalt : matCrust);
        animGroup.add(ribMesh);
    }

    const lavaSpecs = [
        { name: 'lava_flow_front', startAng: 2.22, drift: 0.34, width: 0.21 * S },
        { name: 'lava_flow_back', startAng: 5.32, drift: -0.26, width: 0.18 * S },
        { name: 'lava_flow_west', startAng: 3.18, drift: 0.18, width: 0.14 * S }
    ];
    for (const flow of lavaSpecs) {
        const pts = [];
        const rads = [];
        const steps = 10;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const t = 1.0 - u * 0.96;
            const ang = flow.startAng + Math.sin(u * Math.PI * 1.4) * flow.drift;
            const r = evalConeRadius(t) + (k === 0 ? -0.10 * S : 0.025 * S);
            const y = k === 0 ? coneBaseY + L.coneH - 0.06 * S : coneBaseY + t * L.coneH + 0.02 * S;
            pts.push([Math.cos(ang) * r, Math.max(L.plinthH + 0.02 * S, y), Math.sin(ang) * r]);
            const wScale = 0.65 + Math.sin(u * Math.PI * 0.85) * 0.45 + (u > 0.8 ? 0.35 : 0);
            rads.push(flow.width * wScale);
        }
        const flowGeo = makeTaperedTube(pts, rads, 16, 8, { profile: 'd_trim', aspect: 0.48, normalHint: [0, 1, 0], capEnds: true });
        const flowMesh = markNamedPart(makeMesh(flow.name, flowGeo, matMagma, false));
        animGroup.add(flowMesh);
    }

    const frontPoolAng = 2.22 + Math.sin(1.4 * Math.PI) * 0.34;
    const frontPoolX = Math.cos(frontPoolAng) * (L.rConeBase + 0.14 * S);
    const frontPoolZ = Math.sin(frontPoolAng) * (L.rConeBase + 0.14 * S);
    const puddlePts = [
        [0, L.plinthH - 0.01 * S],
        [0.54 * S, L.plinthH - 0.01 * S],
        [0.56 * S, L.plinthH + 0.04 * S],
        [0.34 * S, L.plinthH + 0.07 * S],
        [0, L.plinthH + 0.08 * S]
    ];
    const lavaPuddle = markNamedPart(makeMesh('volcano_lava_puddle', makeLatheProfile(puddlePts, 16, [1.2, 1.0, 0.88]), matMagma, false));
    lavaPuddle.position.set(frontPoolX, 0, frontPoolZ);
    animGroup.add(lavaPuddle);

    const rSideBase = 0.86 * S;
    const rSideTop = 0.32 * S;
    const sidePts = [
        [0, coneBaseY],
        [rSideBase, coneBaseY],
        [rSideBase * 0.72, coneBaseY + L.sideVentH * 0.45],
        [rSideTop + 0.06 * S, L.sideVentTopY],
        [rSideTop * 0.72, L.sideVentTopY + 0.02 * S],
        [rSideTop * 0.56, L.sideVentTopY - 0.18 * S],
        [0, L.sideVentTopY - 0.18 * S]
    ];
    const sideVent = markNamedPart(makeMesh('volcano_side_vent', bakeConvexEdgeHighlight(makeLatheProfile(sidePts, 16, null, 38)), matBasalt));
    sideVent.position.set(L.sideVentX, 0, L.sideVentZ);
    animGroup.add(sideVent);

    const sideMagmaPts = [
        [0, L.sideVentTopY - 0.19 * S],
        [rSideTop * 0.64, L.sideVentTopY - 0.19 * S],
        [rSideTop * 0.62, L.sideVentTopY - 0.09 * S],
        [0, L.sideVentTopY - 0.06 * S]
    ];
    const sideMagma = makeMesh('side_vent_magma', makeLatheProfile(sideMagmaPts, 14), matMagma, false);
    sideMagma.position.set(L.sideVentX, 0, L.sideVentZ);
    animGroup.add(sideMagma);

    const colCoords = [
        [-1.95 * S, -1.55 * S, 0.72 * S, 0.24 * S],
        [-2.24 * S, -1.26 * S, 0.52 * S, 0.21 * S],
        [-1.68 * S, -1.78 * S, 0.94 * S, 0.25 * S],
        [-1.92 * S, -1.98 * S, 0.44 * S, 0.19 * S],
        [-2.35 * S, -1.62 * S, 0.36 * S, 0.18 * S]
    ];
    for (let c = 0; c < colCoords.length; c++) {
        const [cx, cz, ch, cr] = colCoords[c];
        const colPts = [
            [0, L.plinthH - 0.04 * S],
            [cr, L.plinthH - 0.04 * S],
            [cr * 0.96, L.plinthH + ch - 0.03 * S],
            [cr * 0.84, L.plinthH + ch],
            [0, L.plinthH + ch]
        ];
        const colMesh = makeMesh(`basalt_col_${c + 1}`, bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(colPts, 6))), c % 2 === 0 ? matBasalt : matObsidian);
        colMesh.position.set(cx, 0, cz);
        colMesh.rotation.set((rand() - 0.5) * 0.08, c * 0.52, (rand() - 0.5) * 0.08);
        animGroup.add(colMesh);
    }

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.84, scaleZ: 1.08 })));
    const boulderPos = [
        [2.32 * S, 0.42 * S, 1.05],
        [1.92 * S, -1.68 * S, 1.15],
        [0.45 * S, 2.48 * S, 0.85],
        [-2.42 * S, 0.62 * S, 0.95],
        [0.12 * S, -2.42 * S, 1.08],
        [-0.86 * S, 2.38 * S, 0.78]
    ];
    for (let i = 0; i < boulderPos.length; i++) {
        const [bx, bz, bs] = boulderPos[i];
        const bMesh = makeMesh(`basalt_boulder_${i + 1}`, boulderGeo, i % 2 === 0 ? matBasalt : matCrust);
        bMesh.position.set(bx, L.plinthH + 0.16 * bs * S, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        bMesh.scale.set(bs, bs * 0.88, bs);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const monolith = markNamedPart(makeMesh('volcano_rune_monolith', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.92 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.86)), matBasalt));
    monolith.position.set(1.18 * S, L.plinthH + 0.42 * S, 2.22 * S);
    monolith.rotation.set(-0.08, 0.38, -0.05);
    animGroup.add(monolith);

    const runeDecalMat = makeCanvasDecal('mat_volcano_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.obsidian, primaryColor: magmaHex, accentColor: pal.ember
        });
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.14,
        emissive: magmaHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.25,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('volcano_rune_tablet', monolith, runeDecalMat, [0.36 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (hasPlumeAndCrystals) {
        const crystalSpecs = [
            [-1.56 * S, 1.52 * S, 0.92 * S, 0.16 * S, 0.14, 0.18],
            [-1.82 * S, 1.32 * S, 0.64 * S, 0.13 * S, -0.18, 0.28],
            [-1.34 * S, 1.68 * S, 0.56 * S, 0.12 * S, 0.22, -0.16],
            [1.64 * S, -1.42 * S, 0.78 * S, 0.15 * S, -0.14, -0.22],
            [1.86 * S, -1.16 * S, 0.52 * S, 0.12 * S, 0.16, -0.28]
        ];
        for (let k = 0; k < crystalSpecs.length; k++) {
            const [kx, kz, kh, kr, rx, rz] = crystalSpecs[k];
            const cPts = [
                [0, 0],
                [kr, 0],
                [kr * 0.88, kh * 0.68],
                [0, kh]
            ];
            const cMesh = markNamedPart(makeMesh(`obsidian_crystal_${k + 1}`, bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6))), matObsidian));
            cMesh.position.set(kx, L.plinthH - 0.04 * S, kz);
            cMesh.rotation.set(rx, k * 0.7, rz);
            animGroup.add(cMesh);
        }

        const bubbleGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
        for (const [bi, bx, bz, bs] of [
            [1, 0.16 * S, 0.10 * S, 1.15],
            [2, -0.20 * S, -0.08 * S, 0.85],
            [3, 0.04 * S, -0.18 * S, 0.72]
        ]) {
            const bub = makeMesh(`magma_bubble_${bi}`, bubbleGeo, matMagma, false);
            bub.position.set(bx, L.craterFloorY + 0.17 * S, bz);
            bub.scale.set(bs, bs, bs);
            animGroup.add(bub);
        }
        bubbleGeo.dispose();

        const plumeBaseY = coneBaseY + L.coneH + 0.14 * S;
        const puffSpecs = [
            { name: 'smoke_puff_1', pos: [-0.06 * S, plumeBaseY, 0.04 * S], r: 0.42 * S, sx: 1.18, sy: 0.86, sz: 1.12, detached: false },
            { name: 'smoke_puff_2', pos: [0.18 * S, plumeBaseY + 0.46 * S, -0.10 * S], r: 0.54 * S, sx: 1.24, sy: 0.90, sz: 1.15, detached: false },
            { name: 'smoke_puff_3', pos: [-0.14 * S, plumeBaseY + 0.96 * S, -0.18 * S], r: 0.62 * S, sx: 1.30, sy: 0.88, sz: 1.20, detached: false },
            { name: 'smoke_puff_4', pos: [0.22 * S, plumeBaseY + 1.46 * S, -0.32 * S], r: 0.48 * S, sx: 1.22, sy: 0.84, sz: 1.16, detached: true },
            { name: 'smoke_puff_5', pos: [L.sideVentX + 0.04 * S, L.sideVentTopY + 0.24 * S, L.sideVentZ - 0.02 * S], r: 0.22 * S, sx: 1.12, sy: 0.88, sz: 1.12, detached: true }
        ];
        for (const p of puffSpecs) {
            const pGeo = makeSmoothBlob(p.r, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: p.sx, scaleY: p.sy, scaleZ: p.sz });
            const pMesh = markNamedPart(makeMesh(p.name, pGeo, matSmoke));
            pMesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
            if (p.detached) pMesh.userData.allowFloat = true;
            animGroup.add(pMesh);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, coneBaseY + L.coneH + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });
    addSocket('vfx_exhaust', animGroup, [L.sideVentX, L.sideVentTopY, L.sideVentZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

    addAutoCollider(plinth, { name: 'col_volcano_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coneMesh, { name: 'col_volcano_cone', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}