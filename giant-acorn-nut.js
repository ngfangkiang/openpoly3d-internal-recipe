// Asset: giant_acorn_nut | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant oak acorn diorama with woven cupule scales, woody stem, optional oak sprout & glowing forest mushrooms.

export const meta = {
    id: 'giant_acorn_nut',
    name: 'Giant Acorn Nut',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['forest_landmark', 'nature_diorama', 'night_spores'],
    sceneTags: ['nature', 'acorn', 'nut', 'oak', 'forest', 'giant', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_oak', options: ['golden_oak', 'autumn_amber', 'mossy_ancient'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nutPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasSproutAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Oak Acorn', values: { colorway: 'golden_oak', accentColor: '', nutPlumpness: 1.0, hasSproutAndMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trimmed Acorn', values: { colorway: 'golden_oak', accentColor: '', nutPlumpness: 0.88, hasSproutAndMushrooms: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Colossal Autumn Nut', values: { colorway: 'autumn_amber', accentColor: '', nutPlumpness: 1.15, hasSproutAndMushrooms: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Mossy Acorn', values: { colorway: 'mossy_ancient', accentColor: '#7DFF9B', nutPlumpness: 1.03, hasSproutAndMushrooms: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Plump Bare Acorn', values: { colorway: 'autumn_amber', accentColor: '#FFB347', nutPlumpness: 1.12, hasSproutAndMushrooms: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ancient_oak_stump', 'forest_toadstool_cluster', 'mossy_hollow_log', 'woodland_pinecone_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_oak', 'autumn_amber', 'mossy_ancient'], 'golden_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nutPlumpness = clamp(options.nutPlumpness, 0.85, 1.18, 1.0);
    const hasSproutAndMushrooms = options.hasSproutAndMushrooms !== undefined ? Boolean(options.hasSproutAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, nutPlumpness, hasSproutAndMushrooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_oak: { nut: '#B87236', nutRib: '#965624', cap: '#633E22', scale: '#7A4E2B', stem: '#54351C', moss: '#58A644', leaf: '#4E9A3E', soil: '#6D5440', pebble: '#8A8F96', mushCap: '#D64F3C', mushStem: '#F5EAD6', glow: '#FFB84D' },
        autumn_amber: { nut: '#C46427', nutRib: '#9E4618', cap: '#5A3219', scale: '#754120', stem: '#4B2A14', moss: '#7BA13A', leaf: '#D47B2A', soil: '#664B38', pebble: '#867E78', mushCap: '#E07B32', mushStem: '#F7ECD8', glow: '#FF9E2C' },
        mossy_ancient: { nut: '#8F6238', nutRib: '#6F4926', cap: '#4C3926', scale: '#5D4C32', stem: '#403120', moss: '#3F8E4E', leaf: '#47A866', soil: '#594D43', pebble: '#74807D', mushCap: '#46A38A', mushStem: '#E8F2E4', glow: '#7DFF9B' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.24 * S,
        plinthH: 0.24 * S,
        nutH: 1.66 * S,
        rNut: 0.68 * nutPlumpness * S,
        capBotY: 1.66 * 0.63 * S,
        capTopY: 1.66 * 1.12 * S,
        rCap: 0.68 * nutPlumpness * 1.16 * S,
        stemH: 0.44 * S,
        rStemBase: 0.11 * S,
        rStemTip: 0.068 * S,
        hasSproutAndMushrooms
    });

    const matSoil = makeMat('mat_acorn_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matMoss = makeMat('mat_acorn_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.56 });
    const matPebble = makeMat('mat_acorn_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.86, metalness: 0.03 });
    const matNut = makeMat('mat_acorn_nut', 'wood_natural', { color: pal.nut, roughness: 0.36, metalness: 0.04, clearcoat: 0.28, clearcoatRoughness: 0.26, microKind: 'wood', aoBottom: 0.52 });
    const matNutRib = makeMat('mat_acorn_nut_rib', 'secondary_trim', { color: pal.nutRib, roughness: 0.44, metalness: 0.03, microKind: 'wood' });
    const matCap = makeMat('mat_acorn_cap', 'wood_natural', { color: pal.cap, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoBottom: 0.50 });
    const matScale = makeMat('mat_acorn_scale', 'secondary_trim', { color: pal.scale, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matStem = makeMat('mat_acorn_stem', 'wood_natural', { color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_acorn_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.54, metalness: 0.02, clearcoat: 0.14 });
    const matMushCap = makeMat('mat_acorn_mush_cap', 'primary_surface', { color: pal.mushCap, roughness: 0.46, metalness: 0.02, clearcoat: 0.18 });
    const matMushStem = makeMat('mat_acorn_mush_stem', 'organic_skin', { color: pal.mushStem, roughness: 0.74, metalness: 0.02 });
    const matSporeGlow = makeMat('mat_acorn_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_acorn_soil) matByName.mat_acorn_soil.color.set(p.soil);
        if (matByName.mat_acorn_moss) matByName.mat_acorn_moss.color.set(p.moss);
        if (matByName.mat_acorn_pebble) matByName.mat_acorn_pebble.color.set(p.pebble);
        if (matByName.mat_acorn_nut) matByName.mat_acorn_nut.color.set(p.nut);
        if (matByName.mat_acorn_nut_rib) matByName.mat_acorn_nut_rib.color.set(p.nutRib);
        if (matByName.mat_acorn_cap) matByName.mat_acorn_cap.color.set(p.cap);
        if (matByName.mat_acorn_scale) matByName.mat_acorn_scale.color.set(p.scale);
        if (matByName.mat_acorn_stem) matByName.mat_acorn_stem.color.set(p.stem);
        if (matByName.mat_acorn_leaf) matByName.mat_acorn_leaf.color.set(p.leaf);
        if (matByName.mat_acorn_mush_cap) matByName.mat_acorn_mush_cap.color.set(p.mushCap);
        if (matByName.mat_acorn_mush_stem) matByName.mat_acorn_mush_stem.color.set(p.mushStem);
        if (matByName.mat_acorn_spore_glow) {
            matByName.mat_acorn_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_acorn_spore_glow, g, 0.22);
            setNightEmissive(matByName.mat_acorn_spore_glow, g, 1.55);
        }
    });

    const plinthGroup = makeGroup('acorn_plinth_group');
    animGroup.add(plinthGroup);

    const earthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.66],
        [L.rPlinth * 0.90, L.plinthH * 0.84],
        [0, L.plinthH * 0.84]
    ], 22);
    const earthPlinth = markNamedPart(makeMesh('acorn_earth_plinth', earthGeo, matSoil));
    plinthGroup.add(earthPlinth);

    const mossGeo = makeLatheProfile([
        [0, L.plinthH * 0.72],
        [L.rPlinth * 0.92, L.plinthH * 0.72],
        [L.rPlinth * 0.95, L.plinthH * 0.86],
        [L.rPlinth * 0.86, L.plinthH * 1.00],
        [L.rPlinth * 0.45, L.plinthH * 1.05],
        [0, L.plinthH * 0.96]
    ], 22);
    const mossCushion = markNamedPart(makeMesh('acorn_moss_cushion', mossGeo, matMoss));
    plinthGroup.add(mossCushion);

    const pebbleSpecs = [
        [0.62 * S, 0.56 * S, 0.14 * S, 1.25, 0.62, 1.05, 0.25],
        [-0.72 * S, 0.44 * S, 0.11 * S, 1.15, 0.58, 0.95, -0.45],
        [-0.58 * S, -0.64 * S, 0.13 * S, 1.30, 0.60, 1.00, 0.82],
        [0.68 * S, -0.52 * S, 0.10 * S, 1.10, 0.55, 0.90, -0.75]
    ];
    for (const [idx, [px, pz, rPeb, sx, sy, sz, ry]] of pebbleSpecs.entries()) {
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 101 + idx });
        const peb = makeMesh(`plinth_pebble_${idx + 1}`, pebGeo, matPebble);
        peb.position.set(px, L.plinthH + rPeb * sy * 0.35, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        plinthGroup.add(peb);
    }

    for (let ti = 0; ti < 3; ti++) {
        const ang = (ti / 3) * Math.PI * 2 + 0.52;
        const rIn = L.rNut * 0.52;
        const rOut = L.rPlinth * 0.80;
        const twigPts = [
            [Math.cos(ang) * rIn, L.plinthH * 0.88, Math.sin(ang) * rIn],
            [Math.cos(ang + 0.12) * (rIn + rOut) * 0.5, L.plinthH + 0.055 * S, Math.sin(ang + 0.12) * (rIn + rOut) * 0.5],
            [Math.cos(ang + 0.22) * rOut, L.plinthH * 0.86, Math.sin(ang + 0.22) * rOut]
        ];
        const twigGeo = makeTaperedTube(twigPts, [0.055 * S, 0.044 * S, 0.022 * S], 10, 6);
        const twig = makeMesh(`cradle_root_twig_${ti + 1}`, twigGeo, matStem);
        plinthGroup.add(twig);
    }

    const acornTiltGroup = makeGroup('acorn_hero_assembly');
    acornTiltGroup.position.set(0, L.plinthH - 0.06 * S, 0);
    acornTiltGroup.rotation.set(0.05, 0, -0.14);
    animGroup.add(acornTiltGroup);

    const nutProfileStops = [
        [0.00, 0.00],
        [0.04, 0.13],
        [0.09, 0.36],
        [0.18, 0.62],
        [0.30, 0.82],
        [0.44, 0.95],
        [0.58, 1.00],
        [0.72, 0.97],
        [0.86, 0.84],
        [0.96, 0.52],
        [1.00, 0.00]
    ];
    const evalNutRadius = (t) => {
        const tc = Math.max(0, Math.min(1, t));
        for (let i = 0; i < nutProfileStops.length - 1; i++) {
            const [t0, r0] = nutProfileStops[i];
            const [t1, r1] = nutProfileStops[i + 1];
            if (tc >= t0 && tc <= t1) {
                const f = (tc - t0) / Math.max(1e-5, t1 - t0);
                return (r0 + (r1 - r0) * f) * L.rNut;
            }
        }
        return 0;
    };

    const nutLathePts = nutProfileStops.map(([t, rFrac]) => [rFrac * L.rNut, t * L.nutH]);
    const nutGeo = makeLatheProfile(nutLathePts, 26);
    const nutShell = markNamedPart(makeMesh('acorn_nut_shell', nutGeo, matNut));
    acornTiltGroup.add(nutShell);

    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri / 8) * Math.PI * 2 + 0.18;
        const ribPts = [];
        const ribRadii = [];
        for (let si = 0; si <= 6; si++) {
            const t = 0.13 + (si / 6) * 0.54;
            const rSurface = evalNutRadius(t) - 0.004 * S;
            ribPts.push([Math.cos(ang) * rSurface, t * L.nutH, Math.sin(ang) * rSurface]);
            const taper = Math.sin((si / 6) * Math.PI);
            ribRadii.push((0.011 + 0.014 * taper) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 10, 5);
        const ribMesh = makeMesh(`acorn_nut_rib_${ri + 1}`, ribGeo, matNutRib);
        acornTiltGroup.add(ribMesh);
    }

    const emblemMat = makeCanvasDecal('mat_acorn_oak_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = 'rgba(72, 42, 18, 0.26)';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F2C97D';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F6D99C';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 0.62);
        ctx2d.bezierCurveTo(cx + r * 0.30, cy - r * 0.50, cx + r * 0.42, cy - r * 0.18, cx + r * 0.22, cy - r * 0.02);
        ctx2d.bezierCurveTo(cx + r * 0.48, cy + r * 0.08, cx + r * 0.36, cy + r * 0.42, cx + r * 0.12, cy + r * 0.36);
        ctx2d.lineTo(cx, cy + r * 0.56);
        ctx2d.lineTo(cx - r * 0.12, cy + r * 0.36);
        ctx2d.bezierCurveTo(cx - r * 0.36, cy + r * 0.42, cx - r * 0.48, cy + r * 0.08, cx - r * 0.22, cy - r * 0.02);
        ctx2d.bezierCurveTo(cx - r * 0.42, cy - r * 0.18, cx - r * 0.30, cy - r * 0.50, cx, cy - r * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#7A4A20';
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r * 0.46);
        ctx2d.lineTo(cx, cy + r * 0.56);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('acorn_front_emblem', nutShell, emblemMat, [L.rNut * 0.68, L.rNut * 0.68], {
        face: '+z', shape: 'circle', offsetUV: [0, -0.06 * S],
        surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: acornTiltGroup
    });

    const capH = L.capTopY - L.capBotY;
    const capProfile = [
        [0, L.capBotY + capH * 0.14],
        [L.rNut * 0.90, L.capBotY + capH * 0.04],
        [L.rCap * 0.96, L.capBotY],
        [L.rCap * 1.02, L.capBotY + capH * 0.14],
        [L.rCap * 0.99, L.capBotY + capH * 0.32],
        [L.rCap * 0.89, L.capBotY + capH * 0.54],
        [L.rCap * 0.72, L.capBotY + capH * 0.74],
        [L.rCap * 0.46, L.capBotY + capH * 0.90],
        [L.rCap * 0.22, L.capBotY + capH * 0.98],
        [0, L.capTopY]
    ];
    const capGeo = makeLatheProfile(capProfile, 26);
    const cupuleCap = markNamedPart(makeMesh('acorn_cupule_cap', capGeo, matCap));
    acornTiltGroup.add(cupuleCap);

    const scaleRings = [
        { count: 10, yFrac: 0.22, rMul: 0.97, tilt: 0.34, rScale: 0.145 * S, phase: 0.0 },
        { count: 8, yFrac: 0.54, rMul: 0.84, tilt: 0.68, rScale: 0.132 * S, phase: Math.PI / 8 },
        { count: 5, yFrac: 0.80, rMul: 0.56, tilt: 1.05, rScale: 0.105 * S, phase: 0.25 }
    ];
    const scaleGeo = makeSmoothBlob(1.0, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.55, seed: 303 });
    for (const [ringIdx, ring] of scaleRings.entries()) {
        const yPos = L.capBotY + capH * ring.yFrac;
        const rRing = L.rCap * ring.rMul;
        for (let k = 0; k < ring.count; k++) {
            const ang = (k / ring.count) * Math.PI * 2 + ring.phase;
            const sc = makeMesh(`cupule_scale_r${ringIdx + 1}_${k + 1}`, scaleGeo, matScale);
            sc.position.set(Math.cos(ang) * rRing, yPos, Math.sin(ang) * rRing);
            sc.scale.setScalar(ring.rScale);
            sc.rotation.order = 'YXZ';
            sc.rotation.set(-ring.tilt, Math.atan2(Math.cos(ang), Math.sin(ang)), 0);
            acornTiltGroup.add(sc);
        }
    }
    scaleGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.capTopY - 0.04 * S],
        [L.rStemBase * 1.55, L.capTopY - 0.02 * S],
        [L.rStemBase * 1.38, L.capTopY + 0.045 * S],
        [L.rStemBase * 0.95, L.capTopY + 0.085 * S],
        [0, L.capTopY + 0.085 * S]
    ], 14);
    const stemCollar = markNamedPart(makeMesh('acorn_stem_collar', collarGeo, matStem));
    acornTiltGroup.add(stemCollar);

    const stemPts = [
        [0, L.capTopY - 0.02 * S, 0],
        [0.03 * S, L.capTopY + L.stemH * 0.36, 0.02 * S],
        [0.11 * S, L.capTopY + L.stemH * 0.74, -0.02 * S],
        [0.21 * S, L.capTopY + L.stemH, -0.05 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.82, L.rStemTip * 1.05, L.rStemTip], 12, 8);
    const acornStem = markNamedPart(makeMesh('acorn_woody_stem', stemGeo, matStem));
    acornTiltGroup.add(acornStem);

    const stemTipGeo = makeSmoothBlob(L.rStemTip * 1.12, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 412 });
    const stemTip = makeMesh('acorn_stem_tip_cap', stemTipGeo, matScale);
    stemTip.position.set(0.21 * S, L.capTopY + L.stemH, -0.05 * S);
    stemTip.rotation.z = -0.42;
    acornTiltGroup.add(stemTip);

    const resinGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.95, seed: 515 });
    for (const [bi, angDeg, yOff] of [[1, 32, 0.02 * S], [2, -135, 0.03 * S]]) {
        const ang = (angDeg * Math.PI) / 180;
        const bead = makeMesh(`cupule_amber_dew_${bi}`, resinGeo, matSporeGlow, false);
        bead.position.set(Math.sin(ang) * L.rCap * 0.98, L.capBotY + yOff, Math.cos(ang) * L.rCap * 0.98);
        acornTiltGroup.add(bead);
    }
    resinGeo.dispose();

    if (L.hasSproutAndMushrooms) {
        const shootPts = [
            [0.09 * S, L.capTopY + L.stemH * 0.62, -0.01 * S],
            [0.24 * S, L.capTopY + L.stemH * 0.84, 0.08 * S],
            [0.39 * S, L.capTopY + L.stemH * 0.92, 0.14 * S]
        ];
        const shootMesh = markNamedPart(makeMesh('oak_sprout_shoot', makeTaperedTube(shootPts, [0.034 * S, 0.026 * S, 0.018 * S], 10, 6), matLeaf));
        acornTiltGroup.add(shootMesh);

        const oakLeafPts = [
            [0, 0],
            [0.10 * S, 0.09 * S],
            [0.07 * S, 0.16 * S],
            [0.17 * S, 0.24 * S],
            [0.11 * S, 0.33 * S],
            [0.15 * S, 0.43 * S],
            [0.07 * S, 0.50 * S],
            [0, 0.58 * S],
            [-0.07 * S, 0.50 * S],
            [-0.15 * S, 0.43 * S],
            [-0.11 * S, 0.33 * S],
            [-0.17 * S, 0.24 * S],
            [-0.07 * S, 0.16 * S],
            [-0.10 * S, 0.09 * S]
        ];
        const oakLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(oakLeafPts, 0.028 * S, 0.012 * S, { cornerRadius: 0.018 * S, bevelSegments: 2 }));
        const leafConfigs = [
            { name: 'oak_sprout_leaf_main', pos: [0.36 * S, L.capTopY + L.stemH * 0.90, 0.13 * S], rot: [0.68, 0.38, -0.78], sc: 1.0 },
            { name: 'oak_sprout_leaf_side', pos: [0.23 * S, L.capTopY + L.stemH * 0.80, 0.08 * S], rot: [-0.52, -0.45, -1.12], sc: 0.74 }
        ];
        for (const lf of leafConfigs) {
            const leafMesh = markNamedPart(makeMesh(lf.name, oakLeafGeo, matLeaf));
            leafMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
            leafMesh.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2]);
            leafMesh.scale.setScalar(lf.sc);
            acornTiltGroup.add(leafMesh);
        }
        oakLeafGeo.dispose();

        const mushSpecs = [
            { x: 0.76 * S, z: 0.24 * S, h: 0.34 * S, rCapM: 0.19 * S, leanX: 0.06 * S, leanZ: 0.04 * S },
            { x: 0.58 * S, z: 0.46 * S, h: 0.23 * S, rCapM: 0.13 * S, leanX: -0.03 * S, leanZ: 0.05 * S },
            { x: -0.78 * S, z: -0.22 * S, h: 0.28 * S, rCapM: 0.16 * S, leanX: -0.05 * S, leanZ: -0.03 * S }
        ];
        const spotGeo = makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 618 });
        for (const [mi, ms] of mushSpecs.entries()) {
            const baseY = L.plinthH - 0.02 * S;
            const mStemPts = [
                [ms.x, baseY, ms.z],
                [ms.x + ms.leanX * 0.5, baseY + ms.h * 0.55, ms.z + ms.leanZ * 0.5],
                [ms.x + ms.leanX, baseY + ms.h, ms.z + ms.leanZ]
            ];
            const mStem = makeMesh(`forest_mush_stem_${mi + 1}`, makeTaperedTube(mStemPts, [ms.rCapM * 0.36, ms.rCapM * 0.28, ms.rCapM * 0.24], 8, 7), matMushStem);
            plinthGroup.add(mStem);

            const capHLocal = ms.rCapM * 0.85;
            const mCapGeo = makeLatheProfile([
                [0, 0],
                [ms.rCapM * 0.88, -0.01 * S],
                [ms.rCapM, capHLocal * 0.18],
                [ms.rCapM * 0.86, capHLocal * 0.56],
                [ms.rCapM * 0.48, capHLocal * 0.88],
                [0, capHLocal]
            ], 14);
            const mCap = markNamedPart(makeMesh(`forest_mush_cap_${mi + 1}`, mCapGeo, matMushCap));
            mCap.position.set(ms.x + ms.leanX, baseY + ms.h - 0.01 * S, ms.z + ms.leanZ);
            mCap.rotation.set(ms.leanZ * 1.4, mi * 1.1, -ms.leanX * 1.4);
            plinthGroup.add(mCap);

            for (let sp = 0; sp < 3; sp++) {
                const spAng = (sp / 3) * Math.PI * 2 + mi * 0.9;
                const spot = makeMesh(`mush_spore_spot_${mi + 1}_${sp + 1}`, spotGeo, matSporeGlow, false);
                spot.position.set(
                    ms.x + ms.leanX + Math.cos(spAng) * ms.rCapM * 0.56,
                    baseY + ms.h + capHLocal * 0.62,
                    ms.z + ms.leanZ + Math.sin(spAng) * ms.rCapM * 0.56
                );
                spot.scale.setScalar(ms.rCapM / (0.19 * S));
                plinthGroup.add(spot);
            }
        }
        spotGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.04 * S, L.plinthH + L.capTopY + L.stemH * 0.88, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_acorn_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(acornTiltGroup, { name: 'col_acorn_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}