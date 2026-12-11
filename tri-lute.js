// Asset: tri_lute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi triple-necked bardic tri-lute with sculpted triangular ribbed bowl, carved rosette decal, and harmonic core.
// Grip-center at [0,0,0] along main neck; front soundboard +Z; crown tip +Y; ribbed bowl -Z.

export const meta = {
    id: 'tri_lute',
    name: 'Harmonic Tri-Lute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'musical_instrument', 'energy_core'],
    sceneTags: ['lute', 'tri_lute', 'bard', 'instrument', 'music', 'fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_walnut', options: ['royal_walnut', 'elven_maple', 'ebony_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.46, step: 0.02 },
        neckLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.62, step: 0.04 },
        hasTripleNeck: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tri-Lute', values: { finish: 'royal_walnut', accentColor: '', bodyWidth: 0.38, neckLength: 0.52, hasTripleNeck: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Lute', values: { finish: 'elven_maple', accentColor: '', bodyWidth: 0.32, neckLength: 0.42, hasTripleNeck: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Bardic Tri-Lute', values: { finish: 'ebony_gilded', accentColor: '', bodyWidth: 0.46, neckLength: 0.62, hasTripleNeck: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Resonance', values: { finish: 'ebony_gilded', accentColor: '#00E5FF', bodyWidth: 0.40, neckLength: 0.56, hasTripleNeck: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Maple Solo', values: { finish: 'elven_maple', accentColor: '#FF9E2C', bodyWidth: 0.44, neckLength: 0.46, hasTripleNeck: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bardic_lyre_bow', 'troubadour_feathered_hat', 'concert_lute_stand', 'vinyl_royal_bard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLoftSurface, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_walnut', 'elven_maple', 'ebony_gilded'], 'royal_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.32, 0.46, 0.38);
    const neckLength = clamp(options.neckLength, 0.42, 0.62, 0.52);
    const hasTripleNeck = options.hasTripleNeck !== undefined ? Boolean(options.hasTripleNeck) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bodyWidth, neckLength, hasTripleNeck, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'ebony_gilded' ? 'legendary' : (finish === 'royal_walnut' ? 'epic' : 'rare')
    });

    const PALETTES = {
        royal_walnut: { top: '#D2A26C', bowl: '#7A4B2A', rib: '#56331C', fretboard: '#2D221D', brass: '#D4A24C', steel: '#C8D4E0', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        elven_maple: { top: '#E8CFA2', bowl: '#A67546', rib: '#78502C', fretboard: '#3C2D22', brass: '#DFB664', steel: '#D6E0EA', grip: '#4D6A4A', tassel: '#3B8C5A', glow: '#5CE6A0' },
        ebony_gilded: { top: '#8A5D42', bowl: '#342B30', rib: '#201B20', fretboard: '#1C181C', brass: '#E2B454', steel: '#DCE4F0', grip: '#3A2838', tassel: '#2F6FD6', glow: '#A371F7' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyHVal = 0.44 * S;
    const bodyTopYVal = -0.075 * S;
    const bodyBotYVal = bodyTopYVal - bodyHVal;
    const bodyCenterYVal = bodyTopYVal - bodyHVal * 0.5;
    const neckTopYVal = neckLength * S;

    const L = strictLayout({
        S,
        bodyW: bodyWidth * S,
        bodyH: bodyHVal,
        bodyTopY: bodyTopYVal,
        bodyBotY: bodyBotYVal,
        bodyCenterY: bodyCenterYVal,
        boardThick: 0.032 * S,
        boardCenterZ: 0.008 * S,
        bowlDepth: 0.135 * S,
        neckTopY: neckTopYVal,
        neckW: 0.056 * S,
        neckD: 0.042 * S,
        fretboardThick: 0.012 * S,
        rRosette: Math.min(bodyWidth * 0.19, 0.078) * S,
        rString: 0.0021 * S,
        rPeg: 0.011 * S,
        rGem: 0.032 * S,
        hasTripleNeck
    });

    const matTop = makeMat('mat_lute_top', 'wood_natural', { color: pal.top, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matBowl = makeMat('mat_lute_bowl', 'wood_natural', { color: pal.bowl, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matRib = makeMat('mat_lute_rib', 'wood_natural', { color: pal.rib, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matFretboard = makeMat('mat_lute_fretboard', 'secondary_trim', { color: pal.fretboard, roughness: 0.62, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_lute_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matGrip = makeMat('mat_lute_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matTassel = makeMat('mat_lute_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lute_top) matByName.mat_lute_top.color.set(p.top);
        if (matByName.mat_lute_bowl) matByName.mat_lute_bowl.color.set(p.bowl);
        if (matByName.mat_lute_rib) matByName.mat_lute_rib.color.set(p.rib);
        if (matByName.mat_lute_fretboard) matByName.mat_lute_fretboard.color.set(p.fretboard);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_grip) matByName.mat_lute_grip.color.set(p.grip);
        if (matByName.mat_lute_tassel) matByName.mat_lute_tassel.color.set(p.tassel);
        if (matByName.mat_lute_gem) {
            matByName.mat_lute_gem.color.set(g);
            setDayEmissive(matByName.mat_lute_gem, g, 0.32);
            setNightEmissive(matByName.mat_lute_gem, g, 1.45);
        }
    });

    const halfW = L.bodyW * 0.5;
    const halfH = L.bodyH * 0.5;
    const triContour = [
        [-0.24 * halfW, halfH],
        [0.24 * halfW, halfH],
        [0.58 * halfW, 0.36 * halfH],
        [halfW, -0.34 * halfH],
        [0.84 * halfW, -0.82 * halfH],
        [0.34 * halfW, -halfH],
        [-0.34 * halfW, -halfH],
        [-0.84 * halfW, -0.82 * halfH],
        [-halfW, -0.34 * halfH],
        [-0.58 * halfW, 0.36 * halfH]
    ];

    const soundboardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triContour, L.boardThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.08);
    const soundboardMesh = markNamedPart(makeMesh('lute_soundboard', soundboardGeo, matTop));
    soundboardMesh.position.set(0, L.bodyCenterY, L.boardCenterZ);
    animGroup.add(soundboardMesh);
    soundboardGeo.dispose();

    const bindingContour = triContour.map(([x, y]) => [x * 1.032, y * 1.024]);
    const bindingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bindingContour, L.boardThick * 0.56, 0.005 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.14);
    const bindingMesh = markNamedPart(makeMesh('lute_brass_binding', bindingGeo, matBrass));
    bindingMesh.position.set(0, L.bodyCenterY, L.boardCenterZ - 0.006 * S);
    animGroup.add(bindingMesh);
    bindingGeo.dispose();

    const bowlStations = [
        { t: 0.0, profile: triContour, scaleX: 0.96, scaleY: 0.96 },
        { t: 0.34, profile: triContour, scaleX: 0.88, scaleY: 0.88 },
        { t: 0.72, profile: triContour, scaleX: 0.64, scaleY: 0.64 },
        { t: 1.0, profile: triContour, scaleX: 0.18, scaleY: 0.18 }
    ];
    const bowlGeo = makeLoftSurface([
        [0, L.bodyCenterY, L.boardCenterZ - 0.004 * S],
        [0, L.bodyCenterY - 0.008 * S, L.boardCenterZ - L.bowlDepth * 0.34],
        [0, L.bodyCenterY - 0.016 * S, L.boardCenterZ - L.bowlDepth * 0.72],
        [0, L.bodyCenterY - 0.020 * S, L.boardCenterZ - L.bowlDepth]
    ], bowlStations, { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const bowlMesh = markNamedPart(makeMesh('lute_back_bowl', bowlGeo, matBowl));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    for (const [idx, xFrac] of [-0.54, -0.27, 0, 0.27, 0.54].entries()) {
        const ribArchZ = L.bowlDepth * (1.0 - Math.abs(xFrac) * 0.38);
        const ribGeo = makeTaperedTube([
            [xFrac * halfW * 0.22, L.bodyTopY - 0.012 * S, L.boardCenterZ - 0.016 * S],
            [xFrac * halfW * 0.72, L.bodyCenterY + 0.04 * S, L.boardCenterZ - ribArchZ * 0.82],
            [xFrac * halfW * 0.80, L.bodyCenterY - 0.06 * S, L.boardCenterZ - ribArchZ * 0.98],
            [xFrac * halfW * 0.32, L.bodyBotY + 0.014 * S, L.boardCenterZ - 0.024 * S]
        ], [0.009 * S, 0.013 * S, 0.013 * S, 0.009 * S], 12, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`lute_bowl_rib_${idx + 1}`, ribGeo, matRib));
        ribGeo.dispose();
    }

    const soundboardFrontZ = L.boardCenterZ + L.boardThick * 0.5 + 0.008 * S;
    const rosetteY = L.bodyCenterY + 0.036 * S;
    const bezelGeo = new THREE.TorusGeometry(L.rRosette * 1.04, 0.0085 * S, 8, 24);
    const rosetteBezel = markNamedPart(makeMesh('lute_rosette_bezel', bezelGeo, matBrass));
    rosetteBezel.position.set(0, rosetteY, soundboardFrontZ + 0.002 * S);
    animGroup.add(rosetteBezel);
    bezelGeo.dispose();

    const rosetteMat = makeCanvasDecal('mat_lute_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#18120F';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.34;
            const py = cy + Math.sin(a) * rad * 0.34;
            ctx2d.beginPath();
            ctx2d.arc(px, py, rad * 0.36, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });
    mountSurfaceDecal('lute_rosette_decal', soundboardMesh, rosetteMat, [L.rRosette * 1.92, L.rRosette * 1.92], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.036 * S], parent: animGroup
    });

    const miniHoleGeo = new THREE.TorusGeometry(L.rRosette * 0.34, 0.005 * S, 6, 16);
    const miniCoreGeo = new THREE.CylinderGeometry(L.rRosette * 0.32, L.rRosette * 0.32, 0.008 * S, 14);
    miniCoreGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const hx = sx * halfW * 0.52;
        const hy = L.bodyCenterY - 0.048 * S;
        const ring = makeMesh(`lute_side_soundhole_ring_${sx > 0 ? 'l' : 'r'}`, miniHoleGeo, matBrass);
        ring.position.set(hx, hy, soundboardFrontZ + 0.001 * S);
        animGroup.add(ring);
        const hole = makeMesh(`lute_side_soundhole_core_${sx > 0 ? 'l' : 'r'}`, miniCoreGeo, matFretboard);
        hole.position.set(hx, hy, soundboardFrontZ - 0.001 * S);
        animGroup.add(hole);
    }
    miniHoleGeo.dispose();
    miniCoreGeo.dispose();

    const bridgeY = L.bodyBotY + L.bodyH * 0.22;
    const bridgeW = L.bodyW * 0.44;
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bridgeW * 0.5, -0.016 * S], [bridgeW * 0.5, -0.016 * S],
        [bridgeW * 0.42, 0.018 * S], [-bridgeW * 0.42, 0.018 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.08);
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matFretboard));
    bridgeMesh.position.set(0, bridgeY, soundboardFrontZ + 0.008 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddleGeo = makeRoundedBox(bridgeW * 0.78, 0.008 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    const saddleMesh = makeMesh('lute_bridge_saddle', saddleGeo, matBrass);
    saddleMesh.position.set(0, bridgeY + 0.006 * S, soundboardFrontZ + 0.018 * S);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    const tailpieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.24, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    const tailpiece = markNamedPart(makeMesh('lute_tailpiece', tailpieceGeo, matBrass));
    tailpiece.position.set(0, L.bodyBotY + 0.028 * S, soundboardFrontZ + 0.003 * S);
    animGroup.add(tailpiece);
    tailpieceGeo.dispose();

    const strapHookGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const strapHook = makeMesh('lute_shoulder_strap_loop', strapHookGeo, matBrass);
    strapHook.position.set(halfW * 0.58, L.bodyCenterY + 0.36 * halfH, L.boardCenterZ - 0.006 * S);
    strapHook.rotation.y = Math.PI * 0.35;
    animGroup.add(strapHook);
    strapHookGeo.dispose();

    const neckStartY = L.bodyTopY - 0.035 * S;
    const mainNeckH = L.neckTopY - neckStartY;
    const neckMidY = neckStartY + mainNeckH * 0.5;
    const neckGeo = makeRoundedBox(L.neckW, mainNeckH, L.neckD, 0.014 * S, 2, 2.45);
    const mainNeckMesh = markNamedPart(makeMesh('lute_main_neck', neckGeo, matBowl));
    mainNeckMesh.position.set(0, neckMidY, 0);
    animGroup.add(mainNeckMesh);
    neckGeo.dispose();

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.48, 0.072 * S, L.neckD * 1.45, 0.014 * S, 2, 2.45));
    const heelCollar = markNamedPart(makeMesh('lute_neck_heel', heelGeo, matBrass));
    heelCollar.position.set(0, L.bodyTopY + 0.006 * S, -0.004 * S);
    animGroup.add(heelCollar);
    heelGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.neckW * 0.52, -0.068 * S, 0.068 * S, {
        turns: 4, samples: 40, thickness: 0.007 * S, width: 0.020 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('lute_grip_wrap', gripWrapGeo, matGrip));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const fretboardStartY = 0.072 * S;
    const fretboardH = L.neckTopY - fretboardStartY;
    const fretboardZ = L.neckD * 0.5 + L.fretboardThick * 0.42;
    const fretboardGeo = makeRoundedBox(L.neckW * 0.94, fretboardH, L.fretboardThick, 0.004 * S, 2, 2.5);
    const fretboardMesh = markNamedPart(makeMesh('lute_main_fretboard', fretboardGeo, matFretboard));
    fretboardMesh.position.set(0, fretboardStartY + fretboardH * 0.5, fretboardZ);
    animGroup.add(fretboardMesh);
    fretboardGeo.dispose();

    const fretGeo = makeRoundedBox(L.neckW * 0.96, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const fy = fretboardStartY + fretboardH * (0.14 + i * 0.145);
        const fret = makeMesh(`lute_fret_${i + 1}`, fretGeo, matBrass);
        fret.position.set(0, fy, fretboardZ + L.fretboardThick * 0.52);
        animGroup.add(fret);
    }
    fretGeo.dispose();

    const nutGeo = makeRoundedBox(L.neckW * 1.04, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    const mainNut = makeMesh('lute_main_nut', nutGeo, matBrass);
    mainNut.position.set(0, L.neckTopY - 0.006 * S, fretboardZ + 0.004 * S);
    animGroup.add(mainNut);
    nutGeo.dispose();

    const pegGeo = makeLatheProfile([
        [0, 0], [0.0055 * S, 0.002 * S], [0.0065 * S, 0.028 * S],
        [L.rPeg * 1.15, 0.036 * S], [L.rPeg * 1.25, 0.048 * S], [0.006 * S, 0.056 * S], [0, 0.058 * S]
    ], 10);

    const pegboxH = 0.135 * S;
    const pegboxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.neckW * 0.56, 0], [L.neckW * 0.56, 0],
        [L.neckW * 0.72, pegboxH * 0.65], [L.neckW * 0.44, pegboxH],
        [-L.neckW * 0.44, pegboxH], [-L.neckW * 0.72, pegboxH * 0.65]
    ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const mainPegbox = markNamedPart(makeMesh('lute_main_pegbox', pegboxGeo, matFretboard));
    mainPegbox.position.set(0, L.neckTopY - 0.008 * S, 0.002 * S);
    mainPegbox.rotation.x = -0.24;
    animGroup.add(mainPegbox);
    pegboxGeo.dispose();

    for (const [pi, pyFrac] of [0.34, 0.68].entries()) {
        for (const sx of [-1, 1]) {
            const peg = makeMesh(`lute_main_peg_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, pegGeo, matBrass);
            const py = L.neckTopY + pegboxH * pyFrac;
            const pz = -Math.sin(0.24) * pegboxH * pyFrac;
            peg.position.set(sx * L.neckW * 0.52, py, pz);
            peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(peg);
        }
    }

    const crownY = L.neckTopY + pegboxH * 0.96;
    const crownZ = -Math.sin(0.24) * pegboxH * 0.96;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, 0], [0.044 * S, 0],
        [0.064 * S, 0.048 * S], [0.028 * S, 0.072 * S],
        [0, 0.095 * S], [-0.028 * S, 0.072 * S], [-0.064 * S, 0.048 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownMesh = markNamedPart(makeMesh('lute_crown_finial', crownGeo, matBrass));
    crownMesh.position.set(0, crownY - 0.012 * S, crownZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownY + 0.036 * S, crownZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('lute_harmonic_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const mainStringZBot = soundboardFrontZ + 0.024 * S;
    const mainStringZTop = fretboardZ + 0.010 * S;
    for (const [si, xOff] of [-0.018, -0.006, 0.006, 0.018].entries()) {
        makeStrutBetween(
            `lute_main_string_${si + 1}`,
            [xOff * S, bridgeY + 0.006 * S, mainStringZBot],
            [xOff * S, L.neckTopY - 0.004 * S, mainStringZTop],
            L.rString, matSteel, { embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup }
        );
    }

    if (L.hasTripleNeck) {
        const sideTopY = L.neckTopY * 0.78;
        const sidePegboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.088 * S, 0.030 * S, 0.009 * S, 2, 2.4));
        const sideCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.034 * S, 0.006 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const basePt = [sx * halfW * 0.42, L.bodyTopY - 0.022 * S, 0.002 * S];
            const topPt = [sx * (halfW * 0.42 + 0.072 * S), sideTopY, 0.002 * S];
            const sideNeck = makeStrutBetween(`lute_side_neck_${tag}`, basePt, topPt, [0.019 * S, 0.015 * S], matBowl, {
                embed: 0.016 * S, radialSeg: 8, parent: animGroup
            });
            markNamedPart(sideNeck);

            makeStrutBetween(`lute_side_fretboard_${tag}`, [basePt[0], basePt[1] + 0.02 * S, fretboardZ - 0.004 * S], [topPt[0], topPt[1] - 0.01 * S, fretboardZ - 0.004 * S], 0.011 * S, matFretboard, {
                embed: 0.006 * S, radialSeg: 6, parent: animGroup
            });

            const braceY = L.neckTopY * 0.42;
            const braceX = sx * (halfW * 0.42 + 0.038 * S);
            makeStrutBetween(`lute_neck_brace_${tag}`, [sx * L.neckW * 0.36, braceY, 0], [braceX, braceY + 0.018 * S, 0.002 * S], 0.009 * S, matBrass, {
                embed: 0.012 * S, radialSeg: 8, parent: animGroup
            });

            const sideBox = markNamedPart(makeMesh(`lute_side_pegbox_${tag}`, sidePegboxGeo, matFretboard));
            sideBox.position.set(topPt[0] + sx * 0.006 * S, sideTopY + 0.038 * S, -0.004 * S);
            sideBox.rotation.set(-0.18, 0, -sx * 0.16);
            animGroup.add(sideBox);

            const sideCap = makeMesh(`lute_side_cap_${tag}`, sideCapGeo, matBrass);
            sideCap.position.set(topPt[0] + sx * 0.013 * S, sideTopY + 0.084 * S, -0.012 * S);
            sideCap.rotation.set(-0.18, 0, -sx * 0.16);
            animGroup.add(sideCap);

            for (const [pi, dy] of [0.022, 0.056].entries()) {
                const peg = makeMesh(`lute_side_peg_${tag}_${pi + 1}`, pegGeo, matBrass);
                peg.position.set(topPt[0] + sx * 0.024 * S, sideTopY + dy * S, -0.006 * S);
                peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                animGroup.add(peg);
            }

            for (const [si, dOff] of [-0.006, 0.006].entries()) {
                makeStrutBetween(
                    `lute_drone_string_${tag}_${si + 1}`,
                    [sx * (bridgeW * 0.34) + dOff * S, bridgeY + 0.006 * S, mainStringZBot],
                    [topPt[0] + dOff * S, sideTopY - 0.006 * S, mainStringZTop - 0.004 * S],
                    L.rString * 0.92, matSteel, { embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup }
                );
            }
        }
        sidePegboxGeo.dispose();
        sideCapGeo.dispose();
    }
    pegGeo.dispose();

    const endpinRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const endpinRing = makeMesh('lute_endpin_ring', endpinRingGeo, matBrass);
    endpinRing.position.set(0, L.bodyBotY - 0.012 * S, L.boardCenterZ - 0.008 * S);
    animGroup.add(endpinRing);
    endpinRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bodyBotY - 0.018 * S, L.boardCenterZ - 0.008 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('lute_bard_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, -0.008 * S], [0.012 * S, -0.142 * S, -0.014 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.neckTopY * 0.52, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownY + 0.088 * S, crownZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_tri_lute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}