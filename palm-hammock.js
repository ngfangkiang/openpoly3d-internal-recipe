// Asset: palm_hammock | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Twin curved ringed palm trees with arched fronds, catenary woven hammock on an articulated swing pivot, and tropical beach island plinth.
export const meta = {
    id: 'palm_hammock',
    name: 'Tropical Palm Hammock',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'swaying_hammock', 'tropical_diorama', 'night_lantern'],
    sceneTags: ['palm', 'hammock', 'tropical', 'beach', 'island', 'nature', 'lounge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_breeze', options: ['coral_breeze', 'lagoon_stripe', 'sunset_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.1 },
        hasTikiLanternAndTable: { type: 'boolean', group: 'structure', default: true },
        swayAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Breeze Retreat', values: { colorway: 'coral_breeze', accentColor: '', spanWidth: 2.8, hasTikiLanternAndTable: true, swayAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cove Hammock', values: { colorway: 'lagoon_stripe', accentColor: '', spanWidth: 2.4, hasTikiLanternAndTable: false, swayAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunset Lounge', values: { colorway: 'sunset_gold', accentColor: '', spanWidth: 3.2, hasTikiLanternAndTable: true, swayAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Tiki Lantern Twilight', values: { colorway: 'coral_breeze', accentColor: '#FF9E2C', spanWidth: 2.9, hasTikiLanternAndTable: true, swayAmount: 0.25, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Lagoon Span', values: { colorway: 'lagoon_stripe', accentColor: '#00E5FF', spanWidth: 3.0, hasTikiLanternAndTable: false, swayAmount: -0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tiki_beach_bar', 'tropical_coconut_palm', 'island_wooden_pier', 'beach_surfboard_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeSmoothBlob, makeBeveledExtrude, makeStrutBetween,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        inferWorldTerrainRoleProfile, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_breeze', 'lagoon_stripe', 'sunset_gold'], 'coral_breeze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 2.4, 3.2, 2.8);
    const hasTikiLanternAndTable = options.hasTikiLanternAndTable !== undefined ? Boolean(options.hasTikiLanternAndTable) : true;
    const swayAmount = clamp(options.swayAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasTikiLanternAndTable, swayAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_breeze: { fabric: '#E35B5B', trim: '#FFF3DF', pillow: '#2FA6A0', frond: '#469A3D', frondTip: '#6EC248', glow: '#FF9E2C' },
        lagoon_stripe: { fabric: '#2B8FB8', trim: '#F4F7FA', pillow: '#F2994A', frond: '#3B8F45', frondTip: '#5EBA52', glow: '#4DE8FF' },
        sunset_gold: { fabric: '#E89B3C', trim: '#FFF5E1', pillow: '#C94452', frond: '#4E9A38', frondTip: '#7BC447', glow: '#FFAE34' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_breeze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (spanWidth + 1.35) * S,
        plinthH: 0.24 * S,
        plinthD: 2.15 * S,
        halfSpan: spanWidth * 0.5 * S,
        trunkHL: 3.10 * S,
        trunkHR: 2.85 * S,
        rTrunkBase: 0.20 * S,
        rTrunkTop: 0.11 * S,
        attachY: 1.24 * S,
        attachHalfX: (spanWidth * 0.5 - 0.14) * S,
        barHalfX: (spanWidth * 0.5 - 0.44) * S,
        barDropY: 0.18 * S,
        hammockW: 0.82 * S,
        sagDepth: 0.46 * S,
        rSpreader: 0.026 * S,
        rRope: 0.012 * S
    });

    const matSand = makeMat('mat_island_sand', 'stone_mineral', { color: '#E4C58A', roughness: 0.90, metalness: 0.01, aoBottom: 0.58 });
    const matRock = makeMat('mat_island_rock', 'stone_mineral', { color: '#7D848C', roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: '#8C5E38', roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matWood = makeMat('mat_hammock_wood', 'wood_natural', { color: '#6E4726', roughness: 0.72, metalness: 0.03 });
    const matFrond = makeMat('mat_palm_frond', 'primary_surface', { color: pal.frond, roughness: 0.62, metalness: 0.02 });
    const matFrondTip = makeMat('mat_palm_frond_tip', 'secondary_trim', { color: pal.frondTip, roughness: 0.56, metalness: 0.02 });
    const matFabric = makeMat('mat_hammock_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_hammock_trim', 'cloth_accent', { color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_hammock_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_hammock_rope', 'secondary_trim', { color: '#C8A878', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matCoconut = makeMat('mat_coconut_shell', 'organic_skin', { color: '#5A3720', roughness: 0.52, metalness: 0.04 });
    const matStarfish = makeMat('mat_beach_starfish', 'organic_skin', { color: '#EE6C52', roughness: 0.48, metalness: 0.02 });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#E8F7FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: '#3B7D34', tipColor: '#76C74D', seed: 19 });
    const matGrass = makeMat('mat_beach_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.01, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_breeze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hammock_fabric) matByName.mat_hammock_fabric.color.set(p.fabric);
        if (matByName.mat_hammock_trim) matByName.mat_hammock_trim.color.set(p.trim);
        if (matByName.mat_hammock_pillow) matByName.mat_hammock_pillow.color.set(p.pillow);
        if (matByName.mat_palm_frond) matByName.mat_palm_frond.color.set(p.frond);
        if (matByName.mat_palm_frond_tip) matByName.mat_palm_frond_tip.color.set(p.frondTip);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Sand island plinth & shore scatter
    const plinthRim = makeMesh('sand_plinth_rim', makeRoundedBox(L.plinthW + 0.16 * S, 0.11 * S, L.plinthD + 0.16 * S, 0.05 * S, 2, 2.35), matSand);
    plinthRim.position.set(0, 0.055 * S, 0);
    const plinthTop = markNamedPart(makeMesh('sand_island_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.94), matSand));
    plinthTop.position.set(0, L.plinthH * 0.5 + 0.006 * S, 0);
    animGroup.add(plinthRim, plinthTop);

    const moundGeo = makeSmoothBlob(0.46 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: 7 });
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const mound = makeMesh(`sand_mound_${side}`, moundGeo, matSand);
        mound.position.set(sx * L.halfSpan, L.plinthH - 0.02 * S, 0);
        animGroup.add(mound);
    }
    moundGeo.dispose();

    const rockSpecs = [
        ['rock_1', -L.halfSpan + 0.42 * S, -0.44 * S, 0.22 * S, 1.2, 0.72, 1.0, 11],
        ['rock_2', L.halfSpan - 0.36 * S, 0.42 * S, 0.18 * S, 1.15, 0.65, 0.95, 23],
        ['rock_3', 0.18 * S, -0.58 * S, 0.16 * S, 1.3, 0.60, 0.90, 31]
    ];
    for (const [rName, rx, rz, rRad, sx, sy, sz, rSeed] of rockSpecs) {
        const rock = makeMesh(rName, makeSmoothBlob(rRad, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: rSeed }), matRock);
        rock.position.set(rx, L.plinthH + rRad * sy * 0.35, rz);
        rock.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(rock);
    }

    const grassCoords = [
        [-L.halfSpan - 0.32 * S, 0.26 * S, 0.28 * S],
        [-L.halfSpan + 0.28 * S, -0.52 * S, 0.24 * S],
        [L.halfSpan + 0.28 * S, -0.22 * S, 0.26 * S],
        [L.halfSpan - 0.24 * S, -0.48 * S, 0.22 * S]
    ];
    for (const [gi, [gx, gz, gh]] of grassCoords.entries()) {
        const clump = makeGroundFoliageClump(`beach_grass_${gi + 1}`, matGrass, { blades: 5, width: gh * 0.9, height: gh, tiltDeg: 22 });
        clump.position.set(gx, L.plinthH - 0.01 * S, gz);
        clump.rotation.y = gi * 1.45;
        animGroup.add(clump);
    }

    // Starfish accent on front-right sand
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const rPt = (i % 2 === 0 ? 0.13 : 0.052) * S;
        starPts.push([Math.cos(ang) * rPt, Math.sin(ang) * rPt]);
    }
    const starfish = makeMesh('beach_starfish', makeBeveledExtrude(starPts, 0.032 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S }), matStarfish);
    starfish.position.set(L.halfSpan * 0.42, L.plinthH + 0.008 * S, L.plinthD * 0.30);
    starfish.rotation.y = 0.48;
    animGroup.add(starfish);

    // 2. Twin curved ringed palm trees with arched fronds & coconuts
    const frondProfile = [
        [0, 0.022], [0.48, 0.012], [1.0, -0.024], [0.48, -0.028],
        [0, -0.012], [-0.48, -0.028], [-1.0, -0.024], [-0.48, 0.012]
    ];
    const frondPath = [
        [0, 0, 0],
        [0, 0.22 * S, 0.34 * S],
        [0, 0.24 * S, 0.76 * S],
        [0, 0.06 * S, 1.16 * S],
        [0, -0.26 * S, 1.44 * S]
    ];
    const frondStations = [
        { t: 0.0, profile: frondProfile, scaleX: 0.045 * S, scaleY: 0.55 * S },
        { t: 0.24, profile: frondProfile, scaleX: 0.19 * S, scaleY: 0.85 * S },
        { t: 0.56, profile: frondProfile, scaleX: 0.23 * S, scaleY: 0.90 * S },
        { t: 0.84, profile: frondProfile, scaleX: 0.14 * S, scaleY: 0.72 * S },
        { t: 1.0, profile: frondProfile, scaleX: 0.022 * S, scaleY: 0.35 * S }
    ];
    const frondGeo = makeLoftSurface(frondPath, frondStations, { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const cocoGeo = makeSmoothBlob(0.095 * S, { wSeg: 9, hSeg: 7, amp: 0.06, scaleX: 0.92, scaleY: 1.12, scaleZ: 0.92, seed: 5 });

    const treeSpecs = [
        { side: 'l', sgn: -1, height: L.trunkHL, leanOut: 0.34 * S, leanZ: -0.06 * S, crownRot: 0.18 },
        { side: 'r', sgn: 1, height: L.trunkHR, leanOut: 0.38 * S, leanZ: 0.08 * S, crownRot: 0.52 }
    ];

    const trunkAttachPts = {};
    for (const tr of treeSpecs) {
        const baseX = tr.sgn * L.halfSpan;
        const baseY = L.plinthH * 0.5;
        const pts = [];
        const radii = [];
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const curveOut = tr.sgn * (Math.sin(u * Math.PI * 0.88) * tr.leanOut - Math.pow(u, 2.2) * 0.12 * S);
            const curveZ = Math.sin(u * Math.PI) * tr.leanZ;
            const py = baseY + u * tr.height;
            pts.push([baseX + curveOut, py, curveZ]);
            const flare = u < 0.16 ? 1 + (0.16 - u) * 3.2 : 1.0;
            radii.push((L.rTrunkBase * (1 - u) + L.rTrunkTop * u) * flare);
        }

        const trunkMesh = markNamedPart(makeMesh(`palm_trunk_${tr.side}`, makeTaperedTube(pts, radii, 14, 9), matBark));
        animGroup.add(trunkMesh);

        // Stylized bark ring collars along trunk
        for (let rIdx = 1; rIdx <= 5; rIdx++) {
            const u = rIdx / 6.2;
            const idxF = u * steps;
            const i0 = Math.min(steps - 1, Math.floor(idxF));
            const frac = idxF - i0;
            const px = pts[i0][0] * (1 - frac) + pts[i0 + 1][0] * frac;
            const py = pts[i0][1] * (1 - frac) + pts[i0 + 1][1] * frac;
            const pz = pts[i0][2] * (1 - frac) + pts[i0 + 1][2] * frac;
            const rRing = (radii[i0] * (1 - frac) + radii[i0 + 1] * frac) + 0.016 * S;
            const ringGeo = makeLatheProfile([[0, -0.022 * S], [rRing, -0.022 * S], [rRing + 0.012 * S, 0], [rRing * 0.94, 0.024 * S], [0, 0.024 * S]], 10);
            const ring = makeMesh(`palm_ring_${tr.side}_${rIdx}`, ringGeo, matBark);
            ring.position.set(px, py, pz);
            ring.rotation.z = -tr.sgn * 0.08;
            animGroup.add(ring);
            ringGeo.dispose();
        }

        // Compute trunk centerline at L.attachY for hammock lashing
        const uAttach = clamp((L.attachY - baseY) / tr.height, 0.18, 0.65, 0.36);
        const aIdxF = uAttach * steps;
        const a0 = Math.min(steps - 1, Math.floor(aIdxF));
        const aFrac = aIdxF - a0;
        const ax = pts[a0][0] * (1 - aFrac) + pts[a0 + 1][0] * aFrac;
        const ay = pts[a0][1] * (1 - aFrac) + pts[a0 + 1][1] * aFrac;
        const az = pts[a0][2] * (1 - aFrac) + pts[a0 + 1][2] * aFrac;
        const rAtAttach = radii[a0] * (1 - aFrac) + radii[a0 + 1] * aFrac;
        trunkAttachPts[tr.side] = { x: ax, y: ay, z: az, r: rAtAttach, innerX: ax - tr.sgn * (rAtAttach + 0.012 * S) };

        // Rope lashing band around trunk at attach height
        const lashGeo = makeLatheProfile([[0, -0.055 * S], [rAtAttach + 0.024 * S, -0.055 * S], [rAtAttach + 0.030 * S, 0], [rAtAttach + 0.024 * S, 0.055 * S], [0, 0.055 * S]], 10);
        const lash = markNamedPart(makeMesh(`palm_rope_lashing_${tr.side}`, lashGeo, matRope));
        lash.position.set(ax, ay, az);
        const eyeBolt = makeMesh(`palm_eye_bolt_${tr.side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.5)), matBrass);
        eyeBolt.position.set(ax - tr.sgn * (rAtAttach + 0.018 * S), ay, az);
        animGroup.add(lash, eyeBolt);
        lashGeo.dispose();

        // Crown heart, coconuts, and 2-tier palm fronds
        const topPt = pts[pts.length - 1];
        const crownHeart = markNamedPart(makeMesh(`palm_crown_${tr.side}`, makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: tr.sgn > 0 ? 3 : 8 }), matBark));
        crownHeart.position.set(topPt[0], topPt[1] - 0.02 * S, topPt[2]);
        animGroup.add(crownHeart);

        for (let ci = 0; ci < 3; ci++) {
            const cAng = tr.crownRot + ci * ((Math.PI * 2) / 3) + 0.4;
            const coco = makeMesh(`palm_coconut_${tr.side}_${ci + 1}`, cocoGeo, matCoconut);
            coco.position.set(topPt[0] + Math.cos(cAng) * 0.14 * S, topPt[1] - 0.12 * S, topPt[2] + Math.sin(cAng) * 0.14 * S);
            coco.rotation.set(0.2 * Math.sin(cAng), cAng, 0.2 * Math.cos(cAng));
            animGroup.add(coco);
        }

        const lowerFrondCount = 5;
        for (let fi = 0; fi < lowerFrondCount; fi++) {
            const fAng = tr.crownRot + (fi / lowerFrondCount) * Math.PI * 2;
            const frond = makeMesh(`palm_frond_${tr.side}_lo_${fi + 1}`, frondGeo, matFrond);
            frond.position.set(topPt[0], topPt[1] + 0.02 * S, topPt[2]);
            frond.rotation.set(0.16 + (rand() - 0.5) * 0.08, fAng, 0);
            const fScale = 0.94 + (rand() - 0.5) * 0.14;
            frond.scale.set(fScale, fScale, fScale);
            animGroup.add(frond);
        }

        const upperFrondCount = 3;
        for (let fi = 0; fi < upperFrondCount; fi++) {
            const fAng = tr.crownRot + 0.62 + (fi / upperFrondCount) * Math.PI * 2;
            const frond = makeMesh(`palm_frond_${tr.side}_hi_${fi + 1}`, frondGeo, matFrondTip);
            frond.position.set(topPt[0], topPt[1] + 0.06 * S, topPt[2]);
            frond.rotation.set(-0.24 + (rand() - 0.5) * 0.08, fAng, 0);
            const fScale = 0.74 + (rand() - 0.5) * 0.10;
            frond.scale.set(fScale, fScale, fScale);
            animGroup.add(frond);
        }
    }
    frondGeo.dispose();
    cocoGeo.dispose();

    // 3. Articulated swaying hammock assembly
    const attachMidY = (trunkAttachPts.l.y + trunkAttachPts.r.y) * 0.5;
    const attachMidZ = (trunkAttachPts.l.z + trunkAttachPts.r.z) * 0.5;
    const hammockPivot = markNamedPart(mountPivotAtLocal('hammock_pivot', animGroup, [0, attachMidY, attachMidZ], {
        role: 'hammock_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 28] },
        idleMotion: { swayAmpDeg: 6, swayHz: 0.35 }
    }));
    const hammockOff = makeOffsetGroup(hammockPivot, 'hammock_sway_offset', { rot: [swayAmount * 0.22, 0, 0] });

    const leftAnchor = [trunkAttachPts.l.innerX, trunkAttachPts.l.y - attachMidY, trunkAttachPts.l.z - attachMidZ];
    const rightAnchor = [trunkAttachPts.r.innerX, trunkAttachPts.r.y - attachMidY, trunkAttachPts.r.z - attachMidZ];
    const barHalfX = Math.min(L.barHalfX, Math.abs(leftAnchor[0]) - 0.26 * S, Math.abs(rightAnchor[0]) - 0.26 * S);

    // Hardwood spreader bars & brass ferrules
    const spreaderGeo = makeLatheProfile([
        [0, -L.hammockW * 0.52], [L.rSpreader * 0.85, -L.hammockW * 0.52],
        [L.rSpreader, -L.hammockW * 0.46], [L.rSpreader, L.hammockW * 0.46],
        [L.rSpreader * 0.85, L.hammockW * 0.52], [0, L.hammockW * 0.52]
    ], 10);
    const capGeo = makeLatheProfile([[0, -0.028 * S], [L.rSpreader * 1.18, -0.028 * S], [L.rSpreader * 1.18, 0.028 * S], [0, 0.028 * S]], 10);

    for (const [side, sx, anchor] of [['l', -1, leftAnchor], ['r', 1, rightAnchor]]) {
        const bx = sx * barHalfX;
        const bar = markNamedPart(makeMesh(`hammock_spreader_${side}`, spreaderGeo, matWood));
        bar.position.set(bx, -L.barDropY, 0);
        bar.rotation.x = Math.PI * 0.5;
        hammockOff.add(bar);

        for (const sz of [-1, 1]) {
            const cap = makeMesh(`spreader_cap_${side}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cap.position.set(bx, -L.barDropY, sz * L.hammockW * 0.49);
            cap.rotation.x = Math.PI * 0.5;
            hammockOff.add(cap);
        }

        // 3 fanned suspension ropes bridging eye-bolt to spreader bar
        for (const [ri, zFrac] of [-0.42, 0.0, 0.42].entries()) {
            makeStrutBetween(
                `hammock_rope_${side}_${ri + 1}`,
                anchor,
                [bx, -L.barDropY, zFrac * L.hammockW],
                L.rRope, matRope, { parent: hammockOff, embed: 0.015 * S }
            );
        }
    }
    spreaderGeo.dispose();
    capGeo.dispose();

    // Sculpted catenary hammock bed (U-cupped cross-section along X)
    const bedPath = [];
    const bedStations = [];
    const bedSteps = 12;
    const halfW = L.hammockW * 0.48;
    const bedCupProfile = (cupScale) => [
        [-halfW, 0.06 * S * cupScale + 0.016 * S],
        [-halfW * 0.55, 0.014 * S * cupScale + 0.016 * S],
        [0, 0.016 * S],
        [halfW * 0.55, 0.014 * S * cupScale + 0.016 * S],
        [halfW, 0.06 * S * cupScale + 0.016 * S],
        [halfW, 0.06 * S * cupScale - 0.014 * S],
        [halfW * 0.55, 0.014 * S * cupScale - 0.014 * S],
        [0, -0.014 * S],
        [-halfW * 0.55, 0.014 * S * cupScale - 0.014 * S],
        [-halfW, 0.06 * S * cupScale - 0.014 * S]
    ];

    const frontEdgePts = [];
    const backEdgePts = [];
    for (let i = 0; i <= bedSteps; i++) {
        const u = i / bedSteps;
        const x = -barHalfX + u * barHalfX * 2;
        const sag = Math.sin(u * Math.PI);
        const y = -L.barDropY - sag * L.sagDepth;
        bedPath.push([x, y, 0]);
        const cupScale = 0.25 + 0.85 * sag;
        bedStations.push({ t: u, profile: bedCupProfile(cupScale), scaleX: 1.0, scaleY: 1.0 });
        frontEdgePts.push([x, y + 0.06 * S * cupScale, halfW + 0.008 * S]);
        backEdgePts.push([x, y + 0.06 * S * cupScale, -(halfW + 0.008 * S)]);
    }

    const bedGeo = makeLoftSurface(bedPath, bedStations, {
        tubularSeg: 16, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [0, 1, 0]
    });
    const hammockBed = markNamedPart(makeMesh('hammock_woven_bed', bedGeo, matFabric));
    hammockOff.add(hammockBed);

    // Contrast woven edge piping along front and back rails
    const frontTrim = makeMesh('hammock_trim_front', makeTaperedTube(frontEdgePts, 0.018 * S, 14, 6), matTrim);
    const backTrim = makeMesh('hammock_trim_back', makeTaperedTube(backEdgePts, 0.018 * S, 14, 6), matTrim);
    hammockOff.add(frontTrim, backTrim);

    // Center decorative stripe runner band + hanging braided tassels
    const runnerPts = [];
    const runnerStations = [];
    for (let i = 3; i <= 9; i++) {
        const u = i / bedSteps;
        const x = -barHalfX + u * barHalfX * 2;
        const sag = Math.sin(u * Math.PI);
        const y = -L.barDropY - sag * L.sagDepth + 0.008 * S;
        const cupScale = 0.25 + 0.85 * sag;
        runnerPts.push([x, y, 0]);
        runnerStations.push({ t: (i - 3) / 6, profile: bedCupProfile(cupScale), scaleX: 0.42, scaleY: 0.85 });
    }
    const runnerMesh = makeMesh('hammock_center_stripe', makeLoftSurface(runnerPts, runnerStations, {
        tubularSeg: 8, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [0, 1, 0]
    }), matTrim);
    hammockOff.add(runnerMesh);

    const tasselGeo = makeLatheProfile([[0, -0.095 * S], [0.022 * S, -0.08 * S], [0.014 * S, -0.02 * S], [0.018 * S, 0], [0, 0]], 7);
    for (const sz of [-1, 1]) {
        const zEdge = sz * (halfW + 0.012 * S);
        for (const [ti, u] of [0.22, 0.36, 0.50, 0.64, 0.78].entries()) {
            const tx = -barHalfX + u * barHalfX * 2;
            const sag = Math.sin(u * Math.PI);
            const ty = -L.barDropY - sag * L.sagDepth + 0.055 * S * (0.25 + 0.85 * sag);
            const tassel = makeMesh(`hammock_tassel_${sz > 0 ? 'f' : 'b'}_${ti + 1}`, tasselGeo, matTrim);
            tassel.position.set(tx, ty, zEdge);
            hammockOff.add(tassel);
        }
    }
    tasselGeo.dispose();

    // Plump throw pillow resting at left end of hammock
    const pillow = markNamedPart(makeMesh('hammock_pillow', makeRoundedBox(0.32 * S, 0.14 * S, 0.46 * S, 0.065 * S, 2, 2.2), matPillow));
    pillow.position.set(-barHalfX * 0.56, -L.barDropY - Math.sin(0.22 * Math.PI) * L.sagDepth + 0.068 * S, 0);
    pillow.rotation.set(0.04, 0.10, -0.34);
    hammockOff.add(pillow);

    // 4. Optional Hero Asymmetric Props: Tiki Lantern Post + Driftwood Coconut Table
    let tableTopY = L.plinthH;
    const tableX = -L.plinthW * 0.22;
    const tableZ = L.plinthD * 0.26;

    if (hasTikiLanternAndTable) {
        // Bamboo Tiki Lantern Post (back-right, clamped inside plinth)
        const postX = L.plinthW * 0.27;
        const postZ = -L.plinthD * 0.26;
        const postH = 1.62 * S;
        const tikiPostGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.052 * S, 0.14 * S],
            [0.058 * S, 0.52 * S], [0.048 * S, 0.56 * S],
            [0.054 * S, 1.08 * S], [0.045 * S, 1.12 * S],
            [0.046 * S, postH], [0, postH]
        ], 10);
        const tikiPost = markNamedPart(makeMesh('tiki_lantern_post', tikiPostGeo, matWood));
        tikiPost.position.set(postX, L.plinthH - 0.03 * S, postZ);
        animGroup.add(tikiPost);
        tikiPostGeo.dispose();

        const armEndX = postX - 0.28 * S;
        const armEndY = L.plinthH + postH - 0.06 * S;
        const armEndZ = postZ + 0.14 * S;
        makeStrutBetween('tiki_lantern_arm', [postX, L.plinthH + postH - 0.18 * S, postZ], [armEndX, armEndY, armEndZ], 0.022 * S, matWood, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('tiki_lantern_chain', [armEndX, armEndY, armEndZ], [armEndX, armEndY - 0.16 * S, armEndZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanY = armEndY - 0.29 * S;
        const lanCap = makeMesh('tiki_lantern_cap', makeLatheProfile([[0, 0], [0.115 * S, 0], [0.075 * S, 0.065 * S], [0.025 * S, 0.095 * S], [0, 0.095 * S]], 8), matBrass);
        lanCap.position.set(armEndX, lanY + 0.095 * S, armEndZ);
        const lanBase = makeMesh('tiki_lantern_base', makeRoundedBox(0.18 * S, 0.042 * S, 0.18 * S, 0.014 * S, 1, 2.5), matWood);
        lanBase.position.set(armEndX, lanY - 0.10 * S, armEndZ);
        const lanGlass = makeMesh('tiki_lantern_glass', makeLatheProfile([[0, -0.09 * S], [0.076 * S, -0.09 * S], [0.088 * S, 0], [0.076 * S, 0.09 * S], [0, 0.09 * S]], 10), matGlass, false);
        lanGlass.position.set(armEndX, lanY, armEndZ);
        const lanCore = markNamedPart(makeMesh('tiki_lantern_core', makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35, seed: 13 }), matGlow, false));
        lanCore.position.set(armEndX, lanY - 0.01 * S, armEndZ);
        animGroup.add(lanCap, lanBase, lanGlass, lanCore);

        // Driftwood Side Stump Table + Coconut Drink + 512px Coaster Decal
        const stumpH = 0.42 * S;
        tableTopY = L.plinthH + stumpH - 0.02 * S;
        const stumpGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.19 * S, 0.09 * S],
            [0.175 * S, stumpH * 0.65], [0.21 * S, stumpH], [0, stumpH]
        ], 12);
        const stump = markNamedPart(makeMesh('driftwood_side_table', stumpGeo, matWood));
        stump.position.set(tableX, L.plinthH - 0.02 * S, tableZ);
        animGroup.add(stump);
        stumpGeo.dispose();

        const coasterMat = makeCanvasDecal('mat_tiki_coaster', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#D8B98E', primaryColor: '#6E4726', accentColor: pal.fabric });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08, clipCircle: true });
        mountSurfaceDecal('table_compass_coaster', stump, coasterMat, [0.34 * S, 0.34 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const drinkMesh = makeMesh('coconut_drink', makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.08, seed: 4 }), matCoconut);
        drinkMesh.position.set(tableX + 0.03 * S, tableTopY + 0.078 * S, tableZ - 0.02 * S);
        animGroup.add(drinkMesh);

        makeStrutBetween('coconut_drink_straw', [tableX + 0.03 * S, tableTopY + 0.13 * S, tableZ - 0.02 * S], [tableX + 0.10 * S, tableTopY + 0.25 * S, tableZ + 0.03 * S], 0.008 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
        const umbTop = makeMesh('drink_umbrella_cap', makeLatheProfile([[0, 0.04 * S], [0.075 * S, 0], [0.068 * S, -0.006 * S], [0, 0.034 * S]], 8), matPillow);
        umbTop.position.set(tableX - 0.02 * S, tableTopY + 0.20 * S, tableZ - 0.05 * S);
        umbTop.rotation.set(0.24, 0, 0.28);
        makeStrutBetween('drink_umbrella_stick', [tableX + 0.02 * S, tableTopY + 0.13 * S, tableZ - 0.03 * S], [tableX - 0.015 * S, tableTopY + 0.21 * S, tableZ - 0.045 * S], 0.005 * S, matWood, { parent: animGroup, embed: 0.01 * S });
        animGroup.add(umbTop);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('seat_point', hammockOff, [0, -L.barDropY - L.sagDepth + 0.04 * S, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    if (hasTikiLanternAndTable) {
        addSocket('tabletop_center', animGroup, [tableX, tableTopY, tableZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(plinthTop, { name: 'col_island_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({ name: 'col_palm_l', type: 'capsule', parentNode: animGroup, center: [-L.halfSpan, L.trunkHL * 0.5, 0], radius: 0.24 * S, height: L.trunkHL, axis: 'y', layer: 'foliage' });
    addCollider({ name: 'col_palm_r', type: 'capsule', parentNode: animGroup, center: [L.halfSpan, L.trunkHR * 0.5, 0], radius: 0.24 * S, height: L.trunkHR, axis: 'y', layer: 'foliage' });
    addCollider({ name: 'col_hammock_bed', type: 'box', parentNode: hammockOff, center: [0, -L.barDropY - L.sagDepth * 0.55, 0], halfExtents: [barHalfX, 0.24 * S, L.hammockW * 0.52], layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}