// Asset: yellow_haste_overdrive_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'yellow_haste_overdrive_orb',
    name: 'Yellow Haste Overdrive Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_powerup', 'haste_overdrive'],
    sceneTags: ['powerup', 'orb', 'haste', 'overdrive', 'speed', 'pickup', 'relic', 'yellow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasWingFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Haste Overdrive Core',
            values: { rarity: 'epic', accentColor: '', coreScale: 1.0, hasGyroRings: true, hasWingFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprint Cell',
            values: { rarity: 'rare', accentColor: '', coreScale: 0.85, hasGyroRings: false, hasWingFins: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Hyperdrive Relic',
            values: { rarity: 'legendary', accentColor: '', coreScale: 1.15, hasGyroRings: true, hasWingFins: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Overdrive Surge',
            values: { rarity: 'epic', accentColor: '#FFE135', coreScale: 1.05, hasGyroRings: true, hasWingFins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gyro Turbo Sphere',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', coreScale: 1.0, hasGyroRings: true, hasWingFins: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'blue_aegis_barrier_orb',
        'red_fury_overcharge_orb',
        'green_vitality_surge_orb',
        'chevron_speed_boost_pad'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreScale = clamp(options.coreScale, 0.80, 1.20, 1.0);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasWingFins = options.hasWingFins !== undefined ? Boolean(options.hasWingFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coreScale, hasGyroRings, hasWingFins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { primary: '#E8B923', core: '#FFE44D', hardware: '#B8C4D0', trim: '#3A414A', plinth: '#454C56' },
        epic: { primary: '#F5C400', core: '#FFF04D', hardware: '#D4A24C', trim: '#333942', plinth: '#3E4550' },
        legendary: { primary: '#FFA800', core: '#FFE838', hardware: '#E6B84C', trim: '#2B3038', plinth: '#353B45' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrbVal = 0.132 * S * coreScale;
    const rCollarVal = rOrbVal + 0.015 * S;
    const wingTipRVal = hasWingFins ? rCollarVal + 0.044 * S : rCollarVal + 0.012 * S;
    const rRing1Val = wingTipRVal + 0.036 * S;
    const rRing2Val = rRing1Val + 0.026 * S;
    const plinthHVal = 0.072 * S;
    const orbCenterYVal = plinthHVal + rOrbVal + 0.068 * S;

    const L = strictLayout({
        S,
        coreScale,
        rOrb: rOrbVal,
        rCore: rOrbVal * 0.56,
        rCollar: rCollarVal,
        rPlinth: 0.118 * S,
        plinthH: plinthHVal,
        rCup: rOrbVal * 0.62,
        orbCenterY: orbCenterYVal,
        rMedallion: 0.040 * S,
        rRing1: rRing1Val,
        rRing2: rRing2Val,
        ringTube: 0.0085 * S,
        hasGyroRings,
        hasWingFins
    });

    const matRubberFoot = makeMat('mat_orb_rubber_foot', 'stone_mineral', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoMode: 'cool'
    });
    const matPlinth = makeMat('mat_orb_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.06, microKind: 'panel_lines', aoMode: 'cool'
    });
    const matYellowArmor = makeMat('mat_orb_yellow_armor', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08, aoMode: 'warm'
    });
    const matGoldHardware = makeMat('mat_orb_gold_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDarkSteel = makeMat('mat_orb_dark_steel', 'metal_hardware', {
        color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: '#FFF9D6', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matAccentGlow = makeMat('mat_orb_accent_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.18, metalness: 0.10,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.4,
        pulseAmpRange: [0.85, 1.35]
    });

    const matEmblemDecal = makeCanvasDecal('mat_orb_haste_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;

        ctx.fillStyle = '#242932';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F5C400';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE838';
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.06, cy - h * 0.30);
        ctx.lineTo(cx - w * 0.16, cy + h * 0.03);
        ctx.lineTo(cx - w * 0.01, cy + h * 0.03);
        ctx.lineTo(cx - w * 0.08, cy + h * 0.30);
        ctx.lineTo(cx + w * 0.17, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.02, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.025;
        for (const dy of [-0.14, 0.0, 0.14]) {
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.30, cy + h * dy);
            ctx.lineTo(cx - w * 0.18, cy + h * dy);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.095)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('SPD', cx, cy + h * 0.40, w * 0.48);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.18,
        dayEmissive: '#FFE44D',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE44D',
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_yellow_armor) matByName.mat_orb_yellow_armor.color.set(p.primary);
        if (matByName.mat_orb_gold_hardware) matByName.mat_orb_gold_hardware.color.set(p.hardware);
        if (matByName.mat_orb_dark_steel) matByName.mat_orb_dark_steel.color.set(p.trim);
        if (matByName.mat_orb_plinth) matByName.mat_orb_plinth.color.set(p.plinth);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(cHex);
            setDayEmissive(matByName.mat_orb_core, cHex, 0.42);
            setNightEmissive(matByName.mat_orb_core, cHex, 1.45);
        }
    });

    const evalGlassR = (y) => {
        const dy = y - L.orbCenterY;
        const t = Math.max(0, 1 - (dy * dy) / (L.rOrb * L.rOrb));
        return L.rOrb * Math.sqrt(t);
    };

    // --- 1. Grounded Plinth & Emitter Cradle ---
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 1.04, 0], [L.rPlinth * 1.02, 0.014 * S], [0, 0.014 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('orb_rubber_foot_pad', footPadGeo, matRubberFoot)));
    footPadGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.010 * S],
        [L.rPlinth * 0.96, 0.010 * S],
        [L.rPlinth * 0.92, L.plinthH * 0.52],
        [L.rPlinth * 0.78, L.plinthH * 0.85],
        [L.rPlinth * 0.68, L.plinthH],
        [0, L.plinthH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('orb_base_plinth', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.86, L.plinthH * 0.34],
        [L.rPlinth * 1.01, L.plinthH * 0.40],
        [L.rPlinth * 1.01, L.plinthH * 0.56],
        [L.rPlinth * 0.86, L.plinthH * 0.62],
        [L.rPlinth * 0.86, L.plinthH * 0.34]
    ], 16));
    animGroup.add(makeMesh('orb_base_trim_ring', baseTrimGeo, matGoldHardware));
    baseTrimGeo.dispose();

    const cradleBotY = L.plinthH - 0.010 * S;
    const cupTopY = L.orbCenterY - L.rOrb * 0.72;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cradleBotY],
        [L.rPlinth * 0.44, cradleBotY],
        [L.rPlinth * 0.34, cradleBotY + (cupTopY - cradleBotY) * 0.48],
        [L.rCup * 0.88, cupTopY - 0.014 * S],
        [L.rCup * 1.06, cupTopY],
        [0, cupTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_emitter_cradle', stemGeo, matDarkSteel)));
    stemGeo.dispose();

    const cupLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCup * 0.84, cupTopY - 0.012 * S],
        [L.rCup * 1.12, cupTopY - 0.008 * S],
        [L.rCup * 1.12, cupTopY + 0.014 * S],
        [L.rCup * 0.88, cupTopY + 0.016 * S],
        [L.rCup * 0.84, cupTopY - 0.012 * S]
    ], 16));
    animGroup.add(makeMesh('orb_emitter_lip', cupLipGeo, matYellowArmor));
    cupLipGeo.dispose();

    const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.007 * S, 0.013 * S], [0, 0.013 * S]
    ], 6));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rivet = makeMesh(`orb_plinth_rivet_${i + 1}`, rivetGeo, matGoldHardware);
        rivet.position.set(Math.cos(ang) * L.rPlinth * 0.82, L.plinthH * 0.74, Math.sin(ang) * L.rPlinth * 0.82);
        rivet.rotation.z = -Math.cos(ang) * 0.28;
        rivet.rotation.x = Math.sin(ang) * 0.28;
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // --- 2. Outer Glass Containment Sphere & Equatorial Housing ---
    const glassPts = [];
    const glassSteps = 16;
    for (let i = 0; i <= glassSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / glassSteps) * Math.PI;
        const r = Math.max(0, Math.cos(phi) * L.rOrb);
        const y = L.orbCenterY + Math.sin(phi) * L.rOrb;
        glassPts.push([i === 0 || i === glassSteps ? 0 : r, y]);
    }
    const glassGeo = makeLatheProfile(glassPts, 24);
    animGroup.add(markNamedPart(makeMesh('orb_glass_dome', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const eqHalfH = 0.024 * S;
    const equatorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOrb + 0.003 * S, L.orbCenterY - eqHalfH * 0.72],
        [L.rCollar, L.orbCenterY - eqHalfH],
        [L.rCollar + 0.006 * S, L.orbCenterY],
        [L.rCollar, L.orbCenterY + eqHalfH],
        [L.rOrb + 0.003 * S, L.orbCenterY + eqHalfH * 0.72],
        [L.rOrb + 0.003 * S, L.orbCenterY - eqHalfH * 0.72]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('orb_equator_band', equatorGeo, matYellowArmor)));
    equatorGeo.dispose();

    const eqTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar - 0.004 * S, L.orbCenterY - 0.007 * S],
        [L.rCollar + 0.011 * S, L.orbCenterY - 0.005 * S],
        [L.rCollar + 0.011 * S, L.orbCenterY + 0.005 * S],
        [L.rCollar - 0.004 * S, L.orbCenterY + 0.007 * S],
        [L.rCollar - 0.004 * S, L.orbCenterY - 0.007 * S]
    ], 24));
    animGroup.add(makeMesh('orb_equator_gold_trim', eqTrimGeo, matGoldHardware));
    eqTrimGeo.dispose();

    // 4 External Curved Containment Claw Ribs (strictly outside evalGlassR(y) + 0.008 * S)
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const ribPts = [];
        const yBot = L.plinthH * 0.65;
        const yTop = L.orbCenterY + L.rOrb * 0.82;
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const y = yBot + u * (yTop - yBot);
            const rBase = Math.max(L.rPlinth * 0.66 * (1 - u), evalGlassR(y) + 0.010 * S);
            ribPts.push([c * rBase, y, s * rBase]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.009 * S, 0.008 * S], 12, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`orb_cradle_claw_${i + 1}`, ribGeo, matDarkSteel));
        ribGeo.dispose();
    }

    // --- 3. Crown Cap, Top-Down Vents & Speed Finial ---
    const crownBaseY = L.orbCenterY + L.rOrb * 0.78;
    const crownTopY = L.orbCenterY + L.rOrb + 0.032 * S;
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, crownBaseY],
        [L.rOrb * 0.66, crownBaseY],
        [L.rOrb * 0.70, crownBaseY + 0.016 * S],
        [L.rOrb * 0.54, crownTopY - 0.008 * S],
        [L.rOrb * 0.36, crownTopY],
        [0, crownTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_crown_cap', crownGeo, matDarkSteel)));
    crownGeo.dispose();

    const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOrb * 0.58, crownBaseY + 0.004 * S],
        [L.rOrb * 0.74, crownBaseY + 0.008 * S],
        [L.rOrb * 0.74, crownBaseY + 0.022 * S],
        [L.rOrb * 0.56, crownBaseY + 0.024 * S],
        [L.rOrb * 0.58, crownBaseY + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('orb_crown_collar', crownRingGeo, matYellowArmor));
    crownRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, crownTopY - 0.008 * S],
        [0.028 * S, crownTopY + 0.004 * S],
        [0.016 * S, crownTopY + 0.036 * S],
        [0, crownTopY + 0.064 * S]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('orb_crown_finial', finialGeo, matGoldHardware)));
    finialGeo.dispose();

    const ventGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.030 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const vent = makeMesh(`orb_crown_vent_${i + 1}`, ventGeo, matGoldHardware);
        vent.position.set(Math.sin(ang) * L.rOrb * 0.46, crownTopY - 0.004 * S, Math.cos(ang) * L.rOrb * 0.46);
        vent.rotation.y = ang;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // --- 4. Front & Back Medallions + 512px Haste Emblem Decals ---
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rMedallion * 0.96, -0.014 * S],
        [L.rMedallion, 0.004 * S], [L.rMedallion * 0.90, 0.014 * S], [0, 0.014 * S]
    ], 18));
    medGeo.rotateX(Math.PI * 0.5);

    const frontMed = makeMesh('orb_medallion_front', medGeo, matGoldHardware);
    frontMed.position.set(0, L.orbCenterY, L.rCollar + 0.006 * S);
    animGroup.add(markNamedPart(frontMed));

    const backMed = makeMesh('orb_medallion_back', medGeo, matGoldHardware);
    backMed.position.set(0, L.orbCenterY, -(L.rCollar + 0.006 * S));
    animGroup.add(markNamedPart(backMed));
    medGeo.dispose();

    const decalD = L.rMedallion * 1.66;
    mountSurfaceDecal('orb_decal_front', frontMed, matEmblemDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('orb_decal_back', backMed, matEmblemDecal, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- 5. Animated Energy Core (`core_pivot`) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 28,
            spinAxis: 'y',
            bobAmpMeters: 0.010 * S,
            bobHz: 1.25
        }
    });

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.18],
        [L.rCore * 0.72, -L.rCore * 0.28],
        [L.rCore * 0.88, 0],
        [L.rCore * 0.72, L.rCore * 0.28],
        [0, L.rCore * 1.18]
    ], 8)));
    const coreCrystalMesh = makeMesh('orb_core_crystal', coreCrystalGeo, matCore, false);
    coreCrystalMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreCrystalMesh));
    coreCrystalGeo.dispose();

    const boltPts = [
        [0.012 * S, 0.068 * S],
        [-0.030 * S, 0.004 * S],
        [-0.004 * S, 0.004 * S],
        [-0.018 * S, -0.068 * S],
        [0.032 * S, -0.006 * S],
        [0.006 * S, -0.006 * S]
    ];
    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, 0.016 * S, 0.003 * S, { bevelSegments: 2 }));
    const boltMesh = makeMesh('orb_core_bolt', boltGeo, matAccentGlow, false);
    boltMesh.position.set(0, 0, L.rCore * 0.56);
    boltMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(boltMesh));

    const boltBack = makeMesh('orb_core_bolt_back', boltGeo, matAccentGlow, false);
    boltBack.position.set(0, 0, -L.rCore * 0.56);
    boltBack.rotation.y = Math.PI;
    boltBack.userData.allowFloat = true;
    corePivot.add(boltBack);
    boltGeo.dispose();

    const coreHaloGeo = makeLatheProfile([
        [L.rCore * 1.04, -0.006 * S],
        [L.rCore * 1.20, 0],
        [L.rCore * 1.04, 0.006 * S],
        [L.rCore * 0.98, 0],
        [L.rCore * 1.04, -0.006 * S]
    ], 16);
    const coreHaloMesh = makeMesh('orb_core_halo', coreHaloGeo, matAccentGlow, false);
    coreHaloMesh.rotation.z = 0.24;
    coreHaloMesh.userData.allowFloat = true;
    corePivot.add(coreHaloMesh);
    coreHaloGeo.dispose();

    // --- 6. Optional Swept Haste Wing Fins (`hasWingFins`) ---
    if (L.hasWingFins) {
        const wingUpperPts = [
            [0, -0.014 * S],
            [0.048 * S, 0.034 * S],
            [0.034 * S, 0.056 * S],
            [-0.006 * S, 0.022 * S]
        ];
        const wingLowerPts = [
            [0, -0.018 * S],
            [0.040 * S, -0.008 * S],
            [0.028 * S, 0.012 * S],
            [-0.006 * S, 0.002 * S]
        ];
        const wingUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingUpperPts, 0.010 * S, 0.0025 * S, { bevelSegments: 2 }));
        const wingLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingLowerPts, 0.009 * S, 0.0025 * S, { bevelSegments: 2 }));
        const podGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.4);
        const stripGeo = makeRoundedBox(0.008 * S, 0.026 * S, 0.012 * S, 0.002 * S, 1, 2.2);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const pod = makeMesh(`orb_wing_pod_${side}`, podGeo, matDarkSteel);
            pod.position.set(sgn * (L.rCollar + 0.006 * S), L.orbCenterY, 0);
            animGroup.add(markNamedPart(pod));

            const upperBlade = makeMesh(`orb_wing_upper_${side}`, wingUpperGeo, matYellowArmor);
            upperBlade.position.set(sgn * (L.rCollar + 0.008 * S), L.orbCenterY + 0.010 * S, -0.004 * S);
            upperBlade.rotation.y = sgn === 1 ? -0.22 : Math.PI + 0.22;
            animGroup.add(markNamedPart(upperBlade));

            const lowerBlade = makeMesh(`orb_wing_lower_${side}`, wingLowerGeo, matGoldHardware);
            lowerBlade.position.set(sgn * (L.rCollar + 0.006 * S), L.orbCenterY - 0.014 * S, -0.004 * S);
            lowerBlade.rotation.y = sgn === 1 ? -0.26 : Math.PI + 0.26;
            animGroup.add(lowerBlade);

            const glowStrip = makeMesh(`orb_wing_glow_${side}`, stripGeo, matAccentGlow, false);
            glowStrip.position.set(sgn * (L.rCollar + 0.018 * S), L.orbCenterY, 0.008 * S);
            animGroup.add(glowStrip);
        }
        wingUpperGeo.dispose();
        wingLowerGeo.dispose();
        podGeo.dispose();
        stripGeo.dispose();
    }

    // --- 7. Optional Orbiting Gyro Rings (`hasGyroRings`) ---
    if (L.hasGyroRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.24] });

        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1 - L.ringTube, -L.ringTube * 0.72],
            [L.rRing1 + L.ringTube, -L.ringTube * 0.45],
            [L.rRing1 + L.ringTube, L.ringTube * 0.45],
            [L.rRing1 - L.ringTube, L.ringTube * 0.72],
            [L.rRing1 - L.ringTube, -L.ringTube * 0.72]
        ], 28));
        const ring1Mesh = makeMesh('orb_gyro_ring_1', ring1Geo, matGoldHardware);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(ring1Mesh));
        ring1Geo.dispose();

        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, -0.012 * S], [0.016 * S, 0], [-0.016 * S, 0.012 * S], [-0.006 * S, 0]
        ], 0.012 * S, 0.002 * S, { bevelSegments: 1 }));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const node = makeMesh(`orb_ring1_chevron_${i + 1}`, chevGeo, matYellowArmor);
            node.position.set(Math.cos(ang) * (L.rRing1 + L.ringTube * 0.5), 0, Math.sin(ang) * (L.rRing1 + L.ringTube * 0.5));
            node.rotation.y = -ang + Math.PI * 0.5;
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        chevGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -18, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0, -0.28] });

        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2 - L.ringTube * 0.72, -L.ringTube * 0.55],
            [L.rRing2 + L.ringTube * 0.72, -L.ringTube * 0.35],
            [L.rRing2 + L.ringTube * 0.72, L.ringTube * 0.35],
            [L.rRing2 - L.ringTube * 0.72, L.ringTube * 0.55],
            [L.rRing2 - L.ringTube * 0.72, -L.ringTube * 0.55]
        ], 28));
        const ring2Mesh = makeMesh('orb_gyro_ring_2', ring2Geo, matDarkSteel);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(markNamedPart(ring2Mesh));
        ring2Geo.dispose();

        const arcNodeGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.3);
        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + Math.PI * 0.25;
            const node = makeMesh(`orb_ring2_node_${i + 1}`, arcNodeGeo, matAccentGlow, false);
            node.position.set(Math.cos(ang) * L.rRing2, 0, Math.sin(ang) * L.rRing2);
            node.rotation.y = -ang;
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        arcNodeGeo.dispose();
    }

    // --- 8. Sockets & Analytical Colliders ---
    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_overdrive_orb_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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