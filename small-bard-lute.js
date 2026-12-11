// Asset: small_bard_lute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Renaissance small lute with ribbed pear bowl, carved filigree rosette decal, angled pegbox, skinned silk tassel, and optional cradle stand.

export const meta = {
    id: 'small_bard_lute',
    name: 'Small Bard Lute',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument'],
    sceneTags: ['lute', 'instrument', 'music', 'bard', 'tavern', 'medieval', 'fantasy', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'warm_spruce', options: ['warm_spruce', 'royal_ebony', 'fey_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tavern Spruce Lute', values: { finish: 'warm_spruce', accentColor: '', neckLength: 1.0, hasRibbonTassel: true, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Pocket Lute', values: { finish: 'warm_spruce', accentColor: '', neckLength: 0.85, hasRibbonTassel: false, hasDisplayStand: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Court Master Lute', values: { finish: 'royal_ebony', accentColor: '', neckLength: 1.20, hasRibbonTassel: true, hasDisplayStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Starlight Fey Lute', values: { finish: 'fey_maple', accentColor: '#00E5FF', neckLength: 1.05, hasRibbonTassel: true, hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ebony Troubadour Lute', values: { finish: 'royal_ebony', accentColor: '#FF3B6B', neckLength: 0.95, hasRibbonTassel: true, hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, makeStrutBetween, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['warm_spruce', 'royal_ebony', 'fey_maple'], 'warm_spruce');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.85, 1.20, 1.0);
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, neckLength, hasRibbonTassel, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: finish === 'fey_maple' ? 'legendary' : finish === 'royal_ebony' ? 'epic' : 'rare'
    });

    const PALETTES = {
        warm_spruce: {
            soundboard: '#E4BC82', bowl: '#8E572E', staveAlt: '#C98F54', ebony: '#4A2E1B',
            brass: '#D4A24C', ribbon: '#C93B4B', gem: '#FF9E2C', stand: '#6E4726'
        },
        royal_ebony: {
            soundboard: '#D8B37C', bowl: '#3D2B24', staveAlt: '#7A5036', ebony: '#261D1A',
            brass: '#E0B45A', ribbon: '#2F6FD6', gem: '#A371F7', stand: '#4A3123'
        },
        fey_maple: {
            soundboard: '#F2DFB8', bowl: '#A86E42', staveAlt: '#E2C285', ebony: '#3E4B52',
            brass: '#D8C078', ribbon: '#3B8C5A', gem: '#00E5FF', stand: '#7A5434'
        }
    };
    const pal = PALETTES[finish] || PALETTES.warm_spruce;
    const gemHex = resolveHex(accentColor, pal.gem);
    const ribbonHex = resolveHex(accentColor, pal.ribbon);

    const bodyBaseY = hasDisplayStand ? 0.048 * S : 0.014 * S;
    const bodyH = 0.285 * S;
    const bodyTopY = bodyBaseY + bodyH;
    const neckH = 0.195 * S * neckLength;
    const nutY = bodyTopY + neckH;

    const L = strictLayout({
        S,
        bodyBaseY,
        bodyH,
        bodyTopY,
        bodyHalfW: 0.112 * S,
        bowlDepth: 0.118 * S,
        boardThick: 0.014 * S,
        boardFrontZ: 0.015 * S,
        neckH,
        nutY,
        neckBaseHalfW: 0.028 * S,
        neckTopHalfW: 0.020 * S,
        neckDepth: 0.026 * S,
        fingerboardThick: 0.008 * S,
        pegboxLen: 0.112 * S,
        pegboxW: 0.038 * S,
        pegboxD: 0.024 * S,
        pegboxAngleRad: 0.92,
        rosetteY: bodyBaseY + bodyH * 0.56,
        rRosette: 0.044 * S,
        bridgeY: bodyBaseY + bodyH * 0.24,
        bridgeW: 0.092 * S,
        bridgeH: 0.018 * S,
        bridgeD: 0.013 * S,
        rString: 0.0017 * S,
        rPeg: 0.0052 * S,
        rPin: 0.008 * S,
        rRing: 0.011 * S
    });

    const matSoundboard = makeMat('mat_lute_soundboard', 'wood_natural', {
        color: pal.soundboard, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBowl = makeMat('mat_lute_bowl', 'primary_surface', {
        color: pal.bowl, roughness: 0.54, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matStaveAlt = makeMat('mat_lute_stave_alt', 'secondary_trim', {
        color: pal.staveAlt, roughness: 0.60, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matEbony = makeMat('mat_lute_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.46, metalness: 0.05, microKind: 'wood', aoMode: 'warm'
    });
    const matStand = makeMat('mat_lute_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBone = makeMat('mat_lute_bone', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.42, metalness: 0.02, microKind: 'horn_bone'
    });
    const matRibbon = makeMat('mat_lute_ribbon', 'cloth_accent', {
        color: ribbonHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lute_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRosetteDecal = makeCanvasDecal('mat_lute_rosette_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.47;
        ctx.fillStyle = '#24150D';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E8C589';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(a) * rMax * 0.42;
            const py = cy + Math.sin(a) * rMax * 0.42;
            ctx.strokeStyle = '#D9A756';
            ctx.lineWidth = w * 0.020;
            ctx.beginPath();
            ctx.arc(px, py, rMax * 0.30, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#E6B84C';
        for (let i = 0; i < 8; i++) {
            const a = ((i + 0.5) / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rMax * 0.81, cy + Math.sin(a) * rMax * 0.81, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#382114';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2D28B';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512, clipCircle: true, roughness: 0.48, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.warm_spruce;
        const gHex = rHex(applied.accentColor, p.gem);
        const rHexVal = rHex(applied.accentColor, p.ribbon);
        if (matByName.mat_lute_soundboard) matByName.mat_lute_soundboard.color.set(p.soundboard);
        if (matByName.mat_lute_bowl) matByName.mat_lute_bowl.color.set(p.bowl);
        if (matByName.mat_lute_stave_alt) matByName.mat_lute_stave_alt.color.set(p.staveAlt);
        if (matByName.mat_lute_ebony) matByName.mat_lute_ebony.color.set(p.ebony);
        if (matByName.mat_lute_stand) matByName.mat_lute_stand.color.set(p.stand);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_ribbon) matByName.mat_lute_ribbon.color.set(rHexVal);
        if (matByName.mat_lute_gem) {
            matByName.mat_lute_gem.color.set(gHex);
            setDayEmissive(matByName.mat_lute_gem, gHex, 0.22);
            setNightEmissive(matByName.mat_lute_gem, gHex, 1.35);
        }
        if (matByName.mat_lute_rosette_decal) {
            setDayEmissive(matByName.mat_lute_rosette_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_lute_rosette_decal, gHex, 0.55);
        }
    });

    const evalPearHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const belly = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.82);
        const heel = Math.pow(t, 3.2) * 0.25;
        return L.bodyHalfW * Math.max(0.015, belly * (1.0 - 0.18 * t) + heel);
    };

    const evalBowlDepth = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const dome = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.75);
        const heel = Math.pow(t, 3.0) * 0.22;
        return L.bowlDepth * Math.max(0.02, dome * (1.0 - 0.14 * t) + heel);
    };

    // 1. Pear-shaped soundboard (+Z face)
    const pearPts = [];
    const perimSegs = 14;
    for (let i = 0; i <= perimSegs; i++) {
        const u = i / perimSegs;
        pearPts.push([evalPearHalfW(u), L.bodyBaseY + u * L.bodyH]);
    }
    for (let i = perimSegs; i >= 0; i--) {
        const u = i / perimSegs;
        pearPts.push([-evalPearHalfW(u), L.bodyBaseY + u * L.bodyH]);
    }
    const boardGeo = makeBeveledExtrude(pearPts, L.boardThick, 0.004 * S, {
        axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2, smoothBevel: true
    });
    const soundboardMesh = markNamedPart(makeMesh('lute_soundboard', boardGeo, matSoundboard));
    soundboardMesh.position.set(0, 0, L.boardFrontZ - L.boardThick * 0.5);
    animGroup.add(soundboardMesh);
    boardGeo.dispose();

    // 2. Watertight sculpted pear bowl (-Z dome via makeLoftSurface)
    const dSection = [];
    const domeSegs = 12;
    for (let i = 0; i <= domeSegs; i++) {
        const ang = (i / domeSegs) * Math.PI;
        dSection.push([Math.cos(ang), -Math.sin(ang)]);
    }
    const bowlStations = [];
    const stationUs = [0.0, 0.04, 0.12, 0.25, 0.40, 0.58, 0.76, 0.90, 0.98, 1.0];
    for (const u of stationUs) {
        const w = u === 0 ? L.bodyHalfW * 0.06 : evalPearHalfW(u);
        const d = u === 0 ? L.bowlDepth * 0.06 : evalBowlDepth(u);
        bowlStations.push({ t: u, profile: dSection, scaleX: w, scaleY: d });
    }
    const bowlGeo = makeLoftSurface(
        [[0, L.bodyBaseY, L.boardFrontZ - L.boardThick * 0.65], [0, L.bodyTopY, L.boardFrontZ - L.boardThick * 0.65]],
        bowlStations,
        { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    animGroup.add(markNamedPart(makeMesh('lute_pear_bowl', bowlGeo, matBowl)));
    bowlGeo.dispose();

    // 3. Alternating wooden stave ribs along the -Z bowl back (Back 3/4 craft detail)
    const staveAngles = [-0.95, -0.48, 0.0, 0.48, 0.95];
    for (let si = 0; si < staveAngles.length; si++) {
        const ang = staveAngles[si];
        const sPts = [];
        const sRads = [];
        for (let k = 0; k <= 10; k++) {
            const u = 0.04 + (k / 10) * 0.92;
            const y = L.bodyBaseY + u * L.bodyH;
            const hw = evalPearHalfW(u);
            const bd = evalBowlDepth(u);
            const sx = Math.sin(ang) * hw * 0.985;
            const sz = (L.boardFrontZ - L.boardThick * 0.65) - Math.cos(ang) * bd * 0.985;
            sPts.push([sx, y, sz]);
            sRads.push((0.0065 + 0.003 * Math.sin(u * Math.PI)) * S);
        }
        const ribMat = si % 2 === 0 ? matStaveAlt : matEbony;
        const ribGeo = makeTaperedTube(sPts, sRads, 12, 6, { profile: 'ribbon', aspect: 0.45 });
        animGroup.add(makeMesh(`lute_bowl_stave_${si + 1}`, ribGeo, ribMat));
        ribGeo.dispose();
    }

    // 4. Perimeter purfling binding trim around soundboard rim
    const trimPts = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        trimPts.push([evalPearHalfW(u) + 0.002 * S, L.bodyBaseY + u * L.bodyH, L.boardFrontZ - L.boardThick * 0.35]);
    }
    for (let i = 11; i >= 1; i--) {
        const u = i / 12;
        trimPts.push([-(evalPearHalfW(u) + 0.002 * S), L.bodyBaseY + u * L.bodyH, L.boardFrontZ - L.boardThick * 0.35]);
    }
    const bindingGeo = makeTaperedTube(trimPts, 0.0052 * S, 24, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('lute_edge_binding', bindingGeo, matEbony));
    bindingGeo.dispose();

    // 5. Bottom end-clasp & brass strap button
    const claspGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.3);
    const claspMesh = makeMesh('lute_end_clasp', claspGeo, matEbony);
    claspMesh.position.set(0, L.bodyBaseY + 0.004 * S, -0.012 * S);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const endBtnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPin * 1.1, 0], [L.rPin * 1.25, 0.006 * S],
        [L.rPin * 0.72, 0.010 * S], [L.rPin * 1.05, 0.016 * S], [0, 0.018 * S]
    ], 10));
    const endBtn = makeMesh('lute_strap_button', endBtnGeo, matBrass);
    endBtn.position.set(0, L.bodyBaseY - 0.012 * S, -0.012 * S);
    animGroup.add(endBtn);
    endBtnGeo.dispose();

    // 6. Soundhole rosette bezel, recessed backing disc, 512px filigree decal & core_pivot jewel
    const rosetteBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRosette * 0.88, 0], [L.rRosette * 1.12, 0],
        [L.rRosette * 1.12, 0.008 * S], [L.rRosette * 0.90, 0.010 * S],
        [L.rRosette * 0.88, 0.004 * S]
    ], 20));
    const rosetteBezel = markNamedPart(makeMesh('lute_rosette_bezel', rosetteBezelGeo, matBrass));
    rosetteBezel.rotation.x = Math.PI * 0.5;
    rosetteBezel.position.set(0, L.rosetteY, L.boardFrontZ - 0.001 * S);
    animGroup.add(rosetteBezel);
    rosetteBezelGeo.dispose();

    const rosetteDiscGeo = makeLatheProfile([
        [0, 0], [L.rRosette * 0.94, 0], [L.rRosette * 0.94, 0.006 * S], [0, 0.006 * S]
    ], 18);
    const rosetteDisc = makeMesh('lute_rosette_disc', rosetteDiscGeo, matEbony);
    rosetteDisc.rotation.x = Math.PI * 0.5;
    rosetteDisc.position.set(0, L.rosetteY, L.boardFrontZ - 0.001 * S);
    animGroup.add(rosetteDisc);
    rosetteDiscGeo.dispose();

    const decalDiam = L.rRosette * 1.72;
    mountSurfaceDecal('lute_rosette_decal', rosetteDisc, matRosetteDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyTopY - 0.018 * S, L.boardFrontZ + 0.009 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const gemSettingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.014 * S, 0.006 * S], [0.010 * S, 0.008 * S], [0, 0.004 * S]
    ], 8));
    const gemSetting = makeMesh('lute_crest_setting', gemSettingGeo, matBrass);
    gemSetting.rotation.x = Math.PI * 0.5;
    gemSetting.position.set(0, 0, -0.003 * S);
    corePivot.add(gemSetting);
    gemSettingGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), 0.16);
    const gemMesh = markNamedPart(makeMesh('lute_resonance_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.95, 1.25, 0.58);
    gemMesh.position.set(0, 0, 0.003 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 7. Sculpted ebony bridge, bone saddle & tie pins
    const bw = L.bridgeW * 0.5, bh = L.bridgeH * 0.5;
    const bridgePts = [
        [-bw, -bh * 0.55], [-bw * 0.72, -bh], [bw * 0.72, -bh], [bw, -bh * 0.55],
        [bw * 0.86, bh * 0.65], [bw * 0.58, bh], [-bw * 0.58, bh], [-bw * 0.86, bh * 0.65]
    ];
    const bridgeGeo = makeBeveledExtrude(bridgePts, L.bridgeD, 0.0025 * S, {
        axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    });
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matEbony));
    bridgeMesh.position.set(0, L.bridgeY, L.boardFrontZ + L.bridgeD * 0.42);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddleGeo = makeRoundedBox(L.bridgeW * 0.76, 0.0048 * S, 0.007 * S, 0.0015 * S, 1, 2.4);
    const saddleMesh = makeMesh('lute_bridge_saddle', saddleGeo, matBone);
    saddleMesh.position.set(0, L.bridgeY + 0.002 * S, L.boardFrontZ + L.bridgeD + 0.001 * S);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    // 8. Fretted neck, fingerboard, 7 brass frets & bone nut
    const neckStations = [
        { t: 0.0, profile: dSection, scaleX: L.neckBaseHalfW * 1.12, scaleY: L.neckDepth * 1.25 },
        { t: 0.18, profile: dSection, scaleX: L.neckBaseHalfW, scaleY: L.neckDepth },
        { t: 1.0, profile: dSection, scaleX: L.neckTopHalfW, scaleY: L.neckDepth * 0.82 }
    ];
    const neckGeo = makeLoftSurface(
        [[0, L.bodyTopY - 0.022 * S, L.boardFrontZ - 0.004 * S], [0, L.nutY + 0.006 * S, L.boardFrontZ - 0.004 * S]],
        neckStations,
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    animGroup.add(markNamedPart(makeMesh('lute_neck', neckGeo, matBowl)));
    neckGeo.dispose();

    const neckCollarGeo = makeRoundedBox(L.neckBaseHalfW * 2.25, 0.014 * S, L.neckDepth * 1.22, 0.004 * S, 2, 2.3);
    const neckCollar = makeMesh('lute_neck_collar', neckCollarGeo, matBrass);
    neckCollar.position.set(0, L.bodyTopY + 0.002 * S, L.boardFrontZ - L.neckDepth * 0.45);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const fbGeo = makeRoundedBox(L.neckBaseHalfW * 1.92, L.neckH + 0.012 * S, L.fingerboardThick, 0.0025 * S, 2, 2.3, 0.76);
    const fbMesh = markNamedPart(makeMesh('lute_fingerboard', fbGeo, matEbony));
    fbMesh.position.set(0, L.bodyTopY + L.neckH * 0.5, L.boardFrontZ + L.fingerboardThick * 0.25);
    animGroup.add(fbMesh);
    fbGeo.dispose();

    const fbFrontZ = L.boardFrontZ + L.fingerboardThick * 0.72;
    for (let fi = 0; fi < 7; fi++) {
        const u = (fi + 1) / 8;
        const fy = L.bodyTopY + u * L.neckH;
        const fw = (L.neckBaseHalfW + (L.neckTopHalfW - L.neckBaseHalfW) * u) * 1.88;
        const fretGeo = makeRoundedBox(fw, 0.0032 * S, 0.0036 * S, 0.001 * S, 1, 2.2);
        const fret = makeMesh(`lute_fret_${fi + 1}`, fretGeo, matBrass);
        fret.position.set(0, fy, fbFrontZ + 0.0012 * S);
        animGroup.add(fret);
        fretGeo.dispose();
    }

    const nutGeo = makeRoundedBox(L.neckTopHalfW * 2.02, 0.0075 * S, 0.0085 * S, 0.002 * S, 1, 2.3);
    const nutMesh = makeMesh('lute_nut', nutGeo, matBone);
    nutMesh.position.set(0, L.nutY + 0.002 * S, fbFrontZ + 0.002 * S);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    // 9. Signature angled-back lute pegbox, carved scroll finial & 6 turned tuning pegs
    const pegboxGroup = makeGroup('lute_pegbox_assembly');
    pegboxGroup.position.set(0, L.nutY + 0.002 * S, L.boardFrontZ - 0.006 * S);
    pegboxGroup.rotation.x = -L.pegboxAngleRad;
    animGroup.add(pegboxGroup);

    const pbBackGeo = makeRoundedBox(L.pegboxW, L.pegboxLen, 0.007 * S, 0.0025 * S, 2, 2.3, 0.84);
    const pbBack = markNamedPart(makeMesh('lute_pegbox_spine', pbBackGeo, matEbony));
    pbBack.position.set(0, L.pegboxLen * 0.48, -L.pegboxD * 0.36);
    pegboxGroup.add(pbBack);
    pbBackGeo.dispose();

    for (const [sideIdx, sgn] of [-1, 1].entries()) {
        const cheekGeo = makeRoundedBox(0.0075 * S, L.pegboxLen, L.pegboxD, 0.0025 * S, 2, 2.3, 0.86);
        const cheek = makeMesh(`lute_pegbox_cheek_${sideIdx === 0 ? 'r' : 'l'}`, cheekGeo, matEbony);
        cheek.position.set(sgn * (L.pegboxW * 0.42), L.pegboxLen * 0.48, 0);
        pegboxGroup.add(cheek);
        cheekGeo.dispose();
    }

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.018 * S, 0.015 * S], [0.010 * S, 0.025 * S], [0, 0.028 * S]
    ], 12));
    const finial = markNamedPart(makeMesh('lute_pegbox_finial', finialGeo, matBrass));
    finial.position.set(0, L.pegboxLen * 0.96, -0.002 * S);
    pegboxGroup.add(finial);
    finialGeo.dispose();

    const pegShaftGeo = makeLatheProfile([
        [0, 0], [L.rPeg * 0.72, 0], [L.rPeg * 0.85, 0.026 * S],
        [L.rPeg * 1.45, 0.032 * S], [L.rPeg * 1.15, 0.040 * S], [0, 0.042 * S]
    ], 10);
    const pegPaddleGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.005 * S, 0.002 * S, 1, 2.3);
    for (let pi = 0; pi < 3; pi++) {
        const py = (0.22 + pi * 0.27) * L.pegboxLen;
        for (const [si, sgn] of [-1, 1].entries()) {
            const pTag = `${si === 0 ? 'r' : 'l'}${pi + 1}`;
            const pegUnit = makeGroup(`lute_peg_unit_${pTag}`);
            pegUnit.position.set(sgn * (L.pegboxW * 0.36), py, 0.001 * S);
            pegUnit.rotation.z = -sgn * Math.PI * 0.5;
            pegUnit.rotation.y = (rand() - 0.5) * 0.32;
            pegUnit.add(makeMesh(`lute_peg_shaft_${pTag}`, pegShaftGeo, matEbony));
            const paddle = makeMesh(`lute_peg_paddle_${pTag}`, pegPaddleGeo, matBrass);
            paddle.position.set(0, 0.042 * S, 0);
            pegUnit.add(paddle);
            pegboxGroup.add(pegUnit);
        }
    }
    pegShaftGeo.dispose();
    pegPaddleGeo.dispose();

    // 10. 4 courses of taut metallic strings (bridge -> nut -> pegbox)
    const stringSpreadBridge = L.bridgeW * 0.34;
    const stringSpreadNut = L.neckTopHalfW * 0.72;
    const strZBridge = L.boardFrontZ + L.bridgeD + 0.004 * S;
    const strZNut = fbFrontZ + 0.0055 * S;
    const pbMidY = L.nutY + Math.cos(L.pegboxAngleRad) * L.pegboxLen * 0.48;
    const pbMidZ = (L.boardFrontZ - 0.006 * S) - Math.sin(L.pegboxAngleRad) * L.pegboxLen * 0.48;

    for (let si = 0; si < 4; si++) {
        const f = -1 + (si / 3) * 2;
        const pBridge = [f * stringSpreadBridge, L.bridgeY + 0.002 * S, strZBridge];
        const pNut = [f * stringSpreadNut, L.nutY + 0.002 * S, strZNut];
        const pPeg = [f * stringSpreadNut * 0.75, pbMidY, pbMidZ];
        makeStrutBetween(`lute_string_main_${si + 1}`, pBridge, pNut, L.rString, matBrass, { embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup });
        makeStrutBetween(`lute_string_head_${si + 1}`, pNut, pPeg, L.rString * 0.9, matBrass, { embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup });
    }

    // 11. Optional skinned bardic silk ribbon tassel (structure knob: hasRibbonTassel)
    if (hasRibbonTassel) {
        const ringY = L.nutY - 0.004 * S;
        const ringZ = L.boardFrontZ - L.neckDepth * 0.85;
        const ringX = L.neckTopHalfW + 0.004 * S;
        const eyeletGeo = new THREE.TorusGeometry(L.rRing, 0.0028 * S, 8, 14);
        const eyelet = makeMesh('lute_tassel_ring', eyeletGeo, matBrass);
        eyelet.position.set(ringX, ringY, ringZ);
        eyelet.rotation.y = Math.PI * 0.35;
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [ringX + 0.004 * S, ringY - 0.004 * S, ringZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-45, 45] }
        });

        const ribbonPts = [
            [0, 0.004 * S, 0],
            [0.022 * S, -0.032 * S, -0.010 * S],
            [0.036 * S, -0.078 * S, -0.016 * S],
            [0.028 * S, -0.125 * S, -0.008 * S],
            [0.042 * S, -0.155 * S, 0.004 * S]
        ];
        const ribbonRads = [0.005 * S, 0.010 * S, 0.013 * S, 0.012 * S, 0.008 * S];
        const tasselRig = makeSkinnedTube('lute_bard_ribbon', ribbonPts, ribbonRads, matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 0.28, tubularSeg: 14, radialSeg: 8
        });
        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.008 * S, -0.010 * S], [0.009 * S, 0], [0.005 * S, 0.008 * S], [0, 0.010 * S]
        ], 10));
        const bell = makeMesh('lute_tassel_bell', bellGeo, matBrass);
        bell.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bell);
        bellGeo.dispose();
    }

    // 12. Optional carved wooden A-frame cradle stand (structure knob: hasDisplayStand)
    if (hasDisplayStand) {
        const standSpanX = 0.064 * S;
        const armPts = [
            [-0.088 * S, 0], [0.072 * S, 0], [0.076 * S, 0.024 * S],
            [0.038 * S, 0.068 * S], [0.016 * S, 0.056 * S], [0.028 * S, 0.026 * S],
            [-0.036 * S, 0.026 * S], [-0.074 * S, 0.135 * S], [-0.096 * S, 0.128 * S],
            [-0.082 * S, 0.022 * S]
        ];
        const armGeo = makeBeveledExtrude(armPts, 0.016 * S, 0.003 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        });
        const padGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.2);

        for (const [si, sgn] of [-1, 1].entries()) {
            const sideTag = si === 0 ? 'r' : 'l';
            const arm = markNamedPart(makeMesh(`lute_stand_arm_${sideTag}`, armGeo, matStand));
            arm.position.set(sgn * standSpanX, 0, -0.015 * S);
            animGroup.add(arm);

            const frontPad = makeMesh(`lute_stand_pad_front_${sideTag}`, padGeo, matRibbon);
            frontPad.position.set(sgn * standSpanX, 0.056 * S, 0.012 * S);
            animGroup.add(frontPad);

            const backPad = makeMesh(`lute_stand_pad_back_${sideTag}`, padGeo, matRibbon);
            backPad.position.set(sgn * standSpanX, 0.118 * S, -0.084 * S);
            backPad.rotation.x = 0.35;
            animGroup.add(backPad);
        }
        armGeo.dispose();
        padGeo.dispose();

        const dowelGeo = makeLatheProfile([
            [0, -standSpanX - 0.014 * S], [0.011 * S, -standSpanX - 0.014 * S],
            [0.012 * S, -standSpanX], [0.009 * S, 0],
            [0.012 * S, standSpanX], [0.011 * S, standSpanX + 0.014 * S], [0, standSpanX + 0.014 * S]
        ], 12);
        const dowelFront = makeMesh('lute_stand_dowel_front', dowelGeo, matStand);
        dowelFront.rotation.z = Math.PI * 0.5;
        dowelFront.position.set(0, 0.018 * S, 0.028 * S);
        animGroup.add(dowelFront);

        const dowelBack = makeMesh('lute_stand_dowel_back', dowelGeo, matStand);
        dowelBack.rotation.z = Math.PI * 0.5;
        dowelBack.position.set(0, 0.062 * S, -0.072 * S);
        animGroup.add(dowelBack);
        dowelGeo.dispose();
    }

    // 13. Standard sockets & analytical collider
    addSocket('pickup_center', animGroup, [0, L.bodyBaseY + L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.bodyTopY + L.neckH * 0.48, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_small_lute', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}