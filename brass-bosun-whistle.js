// Asset: brass_bosun_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Maritime brass boatswain's pipe with sculpted buoy, anchor-crested keel, braided lanyard & mahogany cradle.

export const meta = {
    id: 'brass_bosun_whistle',
    name: 'Brass Bosun Whistle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'nautical_instrument', 'signal_tool'],
    sceneTags: ['whistle', 'bosun', 'brass', 'nautical', 'pirate', 'maritime', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'aged_bronze', 'silver_admiral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gunLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quartermaster Brass', values: { finish: 'polished_brass', accentColor: '', gunLength: 1.0, hasLanyard: true, hasDisplayCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Field Pipe', values: { finish: 'aged_bronze', accentColor: '', gunLength: 0.82, hasLanyard: false, hasDisplayCradle: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Admiral Ceremonial Pipe', values: { finish: 'silver_admiral', accentColor: '#2F6FD6', gunLength: 1.22, hasLanyard: true, hasDisplayCradle: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Watch Signal', values: { finish: 'polished_brass', accentColor: '#00E5FF', gunLength: 1.05, hasLanyard: true, hasDisplayCradle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deckhouse Lanyard Pipe', values: { finish: 'aged_bronze', accentColor: '#C93B4B', gunLength: 1.12, hasLanyard: true, hasDisplayCradle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['nautical_brass_compass', 'pirate_spyglass_telescope', 'captains_wax_sealed_logbook', 'ship_deck_signal_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['polished_brass', 'aged_bronze', 'silver_admiral'], 'polished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gunLength = clamp(options.gunLength, 0.82, 1.22, 1.0);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, gunLength, hasLanyard, hasDisplayCradle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'silver_admiral' ? 'legendary' : (finish === 'polished_brass' ? 'epic' : 'rare')
    });

    const PALETTES = {
        polished_brass: { metal: '#D4A24C', trim: '#8F6326', lanyard: '#23447A', velvet: '#8C2332', wood: '#6E4726', gem: '#FF9E2C' },
        aged_bronze: { metal: '#A87948', trim: '#5B4028', lanyard: '#7A3528', velvet: '#3B5C49', wood: '#5A3A22', gem: '#FF9E2C' },
        silver_admiral: { metal: '#C6D2DE', trim: '#D4A24C', lanyard: '#1E3C72', velvet: '#223A66', wood: '#4D3320', gem: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.polished_brass;
    const accentHex = resolveHex(accentColor, pal.lanyard);
    const gemHex = resolveHex(accentColor, pal.gem);

    const rBuoy = 0.068 * S;
    const gunSpan = 0.235 * S * gunLength;
    const zBuoy = 0.105 * S * gunLength;
    const zMouth = zBuoy - gunSpan;
    const zMidGun = (zBuoy + zMouth) * 0.5;
    const baseH = hasDisplayCradle ? 0.044 * S : 0;
    const cradleLift = hasDisplayCradle ? (baseH + 0.046 * S) : 0;
    const keelBotY = cradleLift + 0.002 * S;
    const buoyY = keelBotY + rBuoy;
    const gunFrontY = buoyY + rBuoy * 0.22;
    const gunRearY = buoyY + rBuoy * 0.44;
    const gunMidY = (gunFrontY + gunRearY) * 0.5 + 0.006 * S;
    const keelThick = 0.015 * S;
    const zMedallion = zBuoy - rBuoy * 1.48;
    const yMedallion = keelBotY + (gunMidY - keelBotY) * 0.48;
    const rMedallion = 0.028 * S;
    const zShackle = zMouth + 0.018 * S;
    const yShackle = keelBotY + 0.030 * S;
    const rRing = 0.020 * S;
    const rRope = 0.0085 * S;
    const baseW = 0.215 * S;
    const baseD = (0.32 * gunLength + 0.15) * S;
    const zPlinthCenter = (zBuoy + zMouth) * 0.5;

    const L = strictLayout({
        S, gunLength, rBuoy, gunSpan, zBuoy, zMouth, zMidGun,
        baseH, cradleLift, keelBotY, buoyY, gunFrontY, gunRearY, gunMidY,
        keelThick, zMedallion, yMedallion, rMedallion,
        zShackle, yShackle, rRing, rRope,
        baseW, baseD, zPlinthCenter,
        rGunRear: 0.018 * S,
        rGunMid: 0.0155 * S,
        rGunFront: 0.020 * S,
        rGem: 0.013 * S,
        rFoot: 0.018 * S,
        rRivet: 0.0042 * S,
        deckY: hasDisplayCradle ? baseH : 0
    });

    const matBrass = makeMat('mat_brass_body', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bronze_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matBore = makeMat('mat_bore_dark', 'primary_surface', {
        color: '#1C1B1A', roughness: 0.90, metalness: 0.04
    });
    const matWood = makeMat('mat_wood_cradle', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matLanyard = makeMat('mat_lanyard_rope', 'cloth_accent', {
        color: accentHex, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_signal_glow', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matAnchorDecal = makeCanvasDecal('mat_whistle_anchor_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: '#2B2218', primaryColor: '#E6B84C', accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#302418';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("BOSUN'S PIPE", w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.46 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.polished_brass;
        const lHex = rHex(applied.accentColor, p.lanyard);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_brass_body) matByName.mat_brass_body.color.set(p.metal);
        if (matByName.mat_bronze_trim) matByName.mat_bronze_trim.color.set(p.trim);
        if (matByName.mat_wood_cradle) matByName.mat_wood_cradle.color.set(p.wood);
        if (matByName.mat_lanyard_rope) matByName.mat_lanyard_rope.color.set(lHex);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_signal_glow) {
            matByName.mat_signal_glow.color.set(gHex);
            setDayEmissive(matByName.mat_signal_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_signal_glow, gHex, 1.45);
        }
    });

    // ---- 1. Buoy (Resonator Chamber) + Sound Aperture + Signal Gem Core ----
    const buoyPts = [];
    const buoySegV = 12;
    for (let i = 0; i <= buoySegV; i++) {
        const t = (i / buoySegV) * Math.PI;
        const r = Math.sin(t) * L.rBuoy;
        const y = -Math.cos(t) * L.rBuoy * 0.96;
        buoyPts.push([i === 0 || i === buoySegV ? 0 : r, y]);
    }
    const buoyGeo = bakeConvexEdgeHighlight(makeLatheProfile(buoyPts, 20));
    const buoyMesh = markNamedPart(makeMesh('whistle_buoy_body', buoyGeo, matBrass));
    buoyMesh.position.set(0, L.buoyY, L.zBuoy);
    animGroup.add(buoyMesh);
    buoyGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBuoy * 0.94, -0.011 * S], [L.rBuoy * 1.055, -0.008 * S],
        [L.rBuoy * 1.055, 0.008 * S], [L.rBuoy * 0.94, 0.011 * S],
        [L.rBuoy * 0.94, -0.011 * S]
    ], 20));
    const bandMesh = makeMesh('whistle_buoy_band', bandGeo, matTrim);
    bandMesh.position.set(0, L.buoyY, L.zBuoy);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const apRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.018 * S, 0], [0.029 * S, 0], [0.031 * S, 0.009 * S],
        [0.024 * S, 0.014 * S], [0.017 * S, 0.011 * S], [0.018 * S, 0]
    ], 16));
    const apRimMesh = markNamedPart(makeMesh('whistle_aperture_rim', apRimGeo, matTrim));
    apRimMesh.position.set(0, L.buoyY + L.rBuoy * 0.88, L.zBuoy);
    animGroup.add(apRimMesh);
    apRimGeo.dispose();

    const apCavGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0185 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const apCavMesh = makeMesh('whistle_aperture_cavity', apCavGeo, matBore, false);
    apCavMesh.position.set(0, L.buoyY + L.rBuoy * 0.885, L.zBuoy);
    animGroup.add(apCavMesh);
    apCavGeo.dispose();

    const fippleGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.4);
    const fippleMesh = makeMesh('whistle_fipple_blade', fippleGeo, matBrass);
    fippleMesh.position.set(0, L.buoyY + L.rBuoy * 0.96, L.zBuoy - 0.007 * S);
    fippleMesh.rotation.x = 0.24;
    animGroup.add(fippleMesh);
    fippleGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.buoyY, L.zBuoy + L.rBuoy * 0.93], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.72, -0.006 * S], [L.rGem * 1.38, -0.005 * S],
        [L.rGem * 1.30, 0.007 * S], [L.rGem * 0.85, 0.009 * S],
        [L.rGem * 0.72, -0.006 * S]
    ], 14));
    const gemBezel = makeMesh('whistle_signal_gem_bezel', gemBezelGeo, matTrim);
    gemBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(gemBezel);
    gemBezelGeo.dispose();

    const gemGeo = makeLatheProfile([
        [0, 0], [L.rGem, 0], [L.rGem * 0.88, 0.008 * S], [0, 0.013 * S]
    ], 12);
    const gemMesh = markNamedPart(makeMesh('whistle_signal_gem', gemGeo, matGem, false));
    gemMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- 2. Gun (Tapered Blowpipe), Mouthpiece & Ornamental Ferrules ----
    const gunPts = [
        [0, L.gunRearY, L.zMouth],
        [0, L.gunMidY, L.zMidGun],
        [0, L.gunFrontY, L.zBuoy - L.rBuoy * 0.24]
    ];
    const gunGeo = bakeConvexEdgeHighlight(makeTaperedTube(gunPts, [L.rGunRear, L.rGunMid, L.rGunFront], 16, 14, { capEnds: true }));
    animGroup.add(markNamedPart(makeMesh('whistle_gun_pipe', gunGeo, matBrass)));
    gunGeo.dispose();

    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGunRear * 0.55, -0.022 * S], [L.rGunRear * 1.34, -0.020 * S],
        [L.rGunRear * 1.38, -0.012 * S], [L.rGunRear * 1.12, 0.006 * S],
        [L.rGunRear * 0.88, 0.014 * S], [L.rGunRear * 0.55, 0.014 * S],
        [L.rGunRear * 0.55, -0.022 * S]
    ], 16));
    const mouthMesh = markNamedPart(makeMesh('whistle_mouthpiece_lip', mouthGeo, matBrass));
    mouthMesh.position.set(0, L.gunRearY, L.zMouth);
    mouthMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(mouthMesh);
    mouthGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, -0.021 * S], [L.rGunRear * 0.58, -0.021 * S],
        [L.rGunRear * 0.58, -0.006 * S], [0, -0.006 * S]
    ], 12);
    const boreMesh = makeMesh('whistle_mouthpiece_bore', boreGeo, matBore, false);
    boreMesh.position.set(0, L.gunRearY, L.zMouth);
    boreMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(boreMesh);
    boreGeo.dispose();

    const gunSlope = Math.atan2(L.gunFrontY - L.gunRearY, (L.zBuoy - L.rBuoy * 0.24) - L.zMouth);
    const ferruleSpecs = [
        ['whistle_ferrule_rear', 0.14, L.rGunRear * 1.24, 0.016 * S, matTrim],
        ['whistle_ferrule_mid', 0.48, L.rGunMid * 1.28, 0.026 * S, matTrim],
        ['whistle_ferrule_front', 0.74, L.rGunFront * 1.34, 0.022 * S, matBrass]
    ];
    for (const [fName, fU, fRad, fLen, fMat] of ferruleSpecs) {
        const fz = L.zMouth + ((L.zBuoy - L.rBuoy * 0.24) - L.zMouth) * fU;
        const fy = L.gunRearY + (L.gunFrontY - L.gunRearY) * fU + Math.sin(fU * Math.PI) * 0.006 * S;
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [fRad * 0.72, -fLen * 0.5], [fRad, -fLen * 0.35],
            [fRad, fLen * 0.35], [fRad * 0.72, fLen * 0.5],
            [fRad * 0.72, -fLen * 0.5]
        ], 14));
        const fMesh = makeMesh(fName, fGeo, fMat);
        fMesh.position.set(0, fy, fz);
        fMesh.rotation.x = Math.PI * 0.5 - gunSlope;
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const midFerZ = L.zMouth + ((L.zBuoy - L.rBuoy * 0.24) - L.zMouth) * 0.48;
    const midFerY = L.gunRearY + (L.gunFrontY - L.gunRearY) * 0.48 + 0.006 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rv = makeMesh(`whistle_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(ang) * L.rGunMid * 1.28, midFerY + Math.sin(ang) * L.rGunMid * 1.28, midFerZ);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // ---- 3. Ornamental Keel Fin, Rim Molding & Dual Anchor Medallions ----
    const keelPts2D = [
        [L.zMouth + 0.018 * S, L.gunRearY],
        [L.zMidGun, L.gunMidY],
        [L.zBuoy - L.rBuoy * 0.22, L.gunFrontY],
        [L.zBuoy - L.rBuoy * 0.16, L.buoyY - L.rBuoy * 0.54],
        [L.zBuoy - L.rBuoy * 0.88, L.keelBotY],
        [L.zMouth + 0.048 * S, L.keelBotY],
        [L.zMouth + 0.016 * S, L.keelBotY + 0.026 * S]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelPts2D, L.keelThick, 0.003 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    animGroup.add(markNamedPart(makeMesh('whistle_keel_fin', keelGeo, matBrass)));
    keelGeo.dispose();

    const keelEdgePts = [
        [0, L.keelBotY + 0.026 * S, L.zMouth + 0.018 * S],
        [0, L.keelBotY + 0.003 * S, L.zMouth + 0.048 * S],
        [0, L.keelBotY + 0.003 * S, L.zBuoy - L.rBuoy * 0.88],
        [0, L.buoyY - L.rBuoy * 0.56, L.zBuoy - L.rBuoy * 0.22]
    ];
    const keelEdgeGeo = makeTaperedTube(keelEdgePts, 0.0095 * S, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('whistle_keel_trim_edge', keelEdgeGeo, matTrim));
    keelEdgeGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 0.96, 0.007 * S], [0, 0.007 * S]
    ], 16));
    for (const [side, sgn, face] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const med = markNamedPart(makeMesh(`whistle_medallion_${side}`, medGeo, matTrim));
        med.position.set(sgn * (L.keelThick * 0.5 - 0.001 * S), L.yMedallion, L.zMedallion);
        med.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(med);
        mountSurfaceDecal(`whistle_anchor_decal_${side}`, med, matAnchorDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face, shape: 'circle', surfaceOffset: 0.0045
        });
    }
    medGeo.dispose();

    // ---- 4. Shackle Boss & Hanging Split-Ring ----
    const shackleGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const shackleMesh = markNamedPart(makeMesh('whistle_shackle_ear', shackleGeo, matTrim));
    shackleMesh.position.set(0, L.yShackle, L.zShackle - 0.006 * S);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ringPts.push([0, L.yShackle - L.rRing * 0.65 + Math.cos(a) * L.rRing, L.zShackle - 0.018 * S + Math.sin(a) * L.rRing]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0042 * S, 20, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('whistle_shackle_ring', ringGeo, matBrass)));
    ringGeo.dispose();

    // ---- 5. Optional Carved Mahogany Display Cradle ----
    if (hasDisplayCradle) {
        const lowerPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH * 0.58, L.baseD, 0.009 * S, 2, 2.4));
        const lowerPlinth = markNamedPart(makeMesh('cradle_plinth_base', lowerPlinthGeo, matWood));
        lowerPlinth.position.set(0, L.baseH * 0.29 + 0.008 * S, L.zPlinthCenter);
        animGroup.add(lowerPlinth);
        lowerPlinthGeo.dispose();

        const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.022 * S, L.baseH * 0.44, L.baseD - 0.022 * S, 0.007 * S, 2, 2.4));
        const upperDeck = makeMesh('cradle_plinth_deck', upperDeckGeo, matWood);
        upperDeck.position.set(0, L.baseH * 0.78 + 0.006 * S, L.zPlinthCenter);
        animGroup.add(upperDeck);
        upperDeckGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, 0.007 * S],
            [L.rFoot * 0.78, 0.015 * S], [0, 0.015 * S]
        ], 12));
        let footIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cradle_brass_foot_${footIdx++}`, footGeo, matTrim);
                foot.position.set(sx * (L.baseW * 0.40), 0, L.zPlinthCenter + sz * (L.baseD * 0.42));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const yokeZList = [
            ['front', L.zBuoy - L.rBuoy * 0.96],
            ['rear', L.zMouth + 0.068 * S]
        ];
        const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.018 * S, 0.008 * S],
            [0.011 * S, 0.022 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]
        ], 12));
        const padGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.3);
        for (const [tag, yz] of yokeZList) {
            const post = makeMesh(`cradle_yoke_post_${tag}`, postGeo, matBrass);
            post.position.set(0, L.baseH + 0.002 * S, yz);
            animGroup.add(post);

            const forkPts = [
                [-0.022 * S, L.keelBotY + 0.020 * S, yz],
                [-0.016 * S, L.keelBotY - 0.002 * S, yz],
                [0, L.keelBotY - 0.006 * S, yz],
                [0.016 * S, L.keelBotY - 0.002 * S, yz],
                [0.022 * S, L.keelBotY + 0.020 * S, yz]
            ];
            const forkGeo = makeTaperedTube(forkPts, 0.0055 * S, 12, 8, { capEnds: true });
            animGroup.add(makeMesh(`cradle_yoke_fork_${tag}`, forkGeo, matBrass));
            forkGeo.dispose();

            const pad = makeMesh(`cradle_velvet_pad_${tag}`, padGeo, matVelvet);
            pad.position.set(0, L.keelBotY - 0.001 * S, yz);
            animGroup.add(pad);
        }
        postGeo.dispose();
        padGeo.dispose();

        const plaqueW = 0.098 * S;
        const plaqueH = 0.028 * S;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.003 * S, 1, 2.5));
        const plaque = markNamedPart(makeMesh('cradle_front_plaque', plaqueGeo, matBrass));
        plaque.position.set(0, L.baseH * 0.42 + 0.008 * S, L.zPlinthCenter + L.baseD * 0.5 + 0.002 * S);
        animGroup.add(plaque);
        plaqueGeo.dispose();
        mountSurfaceDecal('cradle_plaque_text', plaque, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
            face: '+z', surfaceOffset: 0.0045
        });

        const rearBarGeo = makeRoundedBox(0.076 * S, 0.014 * S, 0.007 * S, 0.002 * S, 1, 2.4);
        const rearBar = makeMesh('cradle_rear_trim_bar', rearBarGeo, matTrim);
        rearBar.position.set(0, L.baseH * 0.42 + 0.008 * S, L.zPlinthCenter - L.baseD * 0.5 - 0.001 * S);
        animGroup.add(rearBar);
        rearBarGeo.dispose();
    }

    // ---- 6. Optional Braided Nautical Lanyard & Skinned Tassel ----
    if (hasLanyard) {
        const restY = hasDisplayCradle ? (L.baseH + 0.014 * S) : (L.rRope * 1.05);
        const coilZ0 = L.zShackle - 0.028 * S;
        const coilX = hasDisplayCradle ? 0.068 * S : 0.082 * S;
        const ropePts = [
            [0, L.yShackle - L.rRing * 1.15, coilZ0],
            [coilX * 0.35, (L.yShackle + restY) * 0.5, coilZ0 - 0.012 * S],
            [coilX * 0.82, restY + 0.004 * S, coilZ0 + 0.022 * S],
            [coilX, restY, L.zMidGun],
            [coilX * 0.85, restY, L.zBuoy - L.rBuoy * 0.55],
            [coilX * 0.55, restY + 0.003 * S, L.zBuoy - L.rBuoy * 1.25]
        ];
        const ropeGeo = makeTaperedTube(ropePts, L.rRope, 22, 8, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('whistle_lanyard_cord', ropeGeo, matLanyard)));
        ropeGeo.dispose();

        const knotEnd = ropePts[ropePts.length - 1];
        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.011 * S], [L.rRope * 1.45, -0.008 * S],
            [L.rRope * 1.65, 0], [L.rRope * 1.45, 0.008 * S], [0, 0.011 * S]
        ], 12));
        const knotMesh = makeMesh('whistle_lanyard_knot', knotGeo, matTrim);
        knotMesh.position.set(knotEnd[0], knotEnd[1], knotEnd[2]);
        knotMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [knotEnd[0], knotEnd[1], knotEnd[2]], {
            role: 'tassel_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-25, 25], z: [-20, 20] }
        });
        makeSkinnedTube('whistle_lanyard_tassel', [
            [0, 0, 0],
            [0.006 * S, 0.001 * S, -0.018 * S],
            [0.012 * S, 0.001 * S, -0.038 * S],
            [0.016 * S, 0, -0.056 * S]
        ], [L.rRope * 1.15, L.rRope * 1.55, L.rRope * 1.35, L.rRope * 0.65], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8
        });
    }

    addSocket('pickup_center', animGroup, [0, L.buoyY, (L.zMouth + L.zBuoy) * 0.5], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_whistle_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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