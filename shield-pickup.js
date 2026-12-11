// Asset: shield_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'shield_pickup',
    name: 'Aegis Energy Shield Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'shield_powerup'],
    sceneTags: ['shield', 'pickup', 'powerup', 'armor', 'energy', 'buff', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.56, step: 0.04 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasCornerWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Shield Cell', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.44, hasOrbitRings: true, hasCornerWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standard Buckler', values: { rarity: 'common', accentColor: '', shieldHeight: 0.36, hasOrbitRings: false, hasCornerWings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Sovereign Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.54, hasOrbitRings: true, hasCornerWings: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Overcharged Barrier', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.48, hasOrbitRings: true, hasCornerWings: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Winged Solar Crest', values: { rarity: 'legendary', accentColor: '#FF9E2C', shieldHeight: 0.42, hasOrbitRings: false, hasCornerWings: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['health_medkit_pickup', 'speed_boost_orb', 'ammo_crate_pickup', 'overcharge_battery_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.36, 0.56, 0.44);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasCornerWings = options.hasCornerWings !== undefined ? Boolean(options.hasCornerWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, hasOrbitRings, hasCornerWings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { enamel: '#4A6B8A', metal: '#B8C4D0', trim: '#3A414A', core: '#56D8FF', leather: '#5A3A22' },
        rare: { enamel: '#2F6FD6', metal: '#C6D2DF', trim: '#2E3642', core: '#00E5FF', leather: '#5A3A22' },
        epic: { enamel: '#6B3FA0', metal: '#D4A24C', trim: '#342B42', core: '#C86BFF', leather: '#4D2F28' },
        legendary: { enamel: '#B83344', metal: '#E6B84C', trim: '#3A282C', core: '#FF9E2C', leather: '#5A3420' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const coreHex = resolveHex(accentColor, pal.core);

    const shieldH = shieldHeight * S;
    const shieldW = shieldH * 0.78;
    const shieldD = 0.056 * S;
    const plinthH = 0.064 * S;
    const pylonH = 0.056 * S;
    const shieldBotY = plinthH + pylonH - 0.014 * S;
    const shieldCenterY = shieldBotY + shieldH * 0.52;
    const wingOuterX = hasCornerWings ? shieldW * 0.64 : shieldW * 0.52;
    const maxBodyR = Math.hypot(wingOuterX, shieldH * 0.50);

    const L = strictLayout({
        S, shieldH, shieldW, shieldD,
        plinthH, pylonH, shieldBotY, shieldCenterY,
        rPlinth: 0.135 * S,
        rPylon: 0.028 * S,
        rBezel: shieldW * 0.21,
        rCore: shieldW * 0.135,
        rBoss: shieldW * 0.125,
        rRivet: 0.010 * S,
        rRing1: maxBodyR + 0.036 * S,
        rRing2: maxBodyR + 0.064 * S,
        rTube: 0.0085 * S,
        wingOuterX, maxBodyR,
        coreZ: shieldD * 0.50 + 0.022 * S
    });

    const matEnamel = makeMat('mat_shield_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.42, metalness: 0.08, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_shield_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_shield_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCore = makeMat('mat_shield_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: coreHex, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const matCrestDecal = makeCanvasDecal('mat_shield_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1C2534';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.40, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.30, cy + r * 0.26);
        ctx.lineTo(cx, cy + r * 0.54);
        ctx.lineTo(cx - r * 0.30, cy + r * 0.26);
        ctx.lineTo(cx - r * 0.40, cy - r * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', cx, cy + r * 0.02, w * 0.5);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_shield_enamel) matByName.mat_shield_enamel.color.set(p.enamel);
        if (matByName.mat_shield_metal) matByName.mat_shield_metal.color.set(p.metal);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_core) {
            matByName.mat_shield_core.color.set(cHex);
            setDayEmissive(matByName.mat_shield_core, cHex, 0.42);
            setNightEmissive(matByName.mat_shield_core, cHex, 1.55);
        }
        if (matByName.mat_orbit_ring) {
            matByName.mat_orbit_ring.color.set(cHex);
            setDayEmissive(matByName.mat_orbit_ring, cHex, 0.22);
            setNightEmissive(matByName.mat_orbit_ring, cHex, 0.85);
        }
        if (matByName.mat_shield_crest_decal) {
            setDayEmissive(matByName.mat_shield_crest_decal, cHex, 0.15);
            setNightEmissive(matByName.mat_shield_crest_decal, cHex, 0.75);
        }
    });

    const plinthGroup = makeGroup('shield_plinth_group');
    animGroup.add(plinthGroup);

    const padGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 1.04, 0], [L.rPlinth * 1.04, 0.014 * S],
        [L.rPlinth * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 16);
    plinthGroup.add(markNamedPart(makeMesh('shield_plinth_pad', padGeo, matTrim)));
    padGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S], [L.rPlinth * 0.94, 0.012 * S], [L.rPlinth * 0.88, L.plinthH * 0.72],
        [L.rPlinth * 0.74, L.plinthH], [0, L.plinthH]
    ], 12));
    plinthGroup.add(markNamedPart(makeMesh('shield_plinth_body', plinthGeo, matMetal)));
    plinthGeo.dispose();

    const emitterGeo = makeLatheProfile([
        [L.rPlinth * 0.42, L.plinthH - 0.004 * S], [L.rPlinth * 0.66, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.62, L.plinthH + 0.009 * S], [L.rPlinth * 0.46, L.plinthH + 0.009 * S]
    ], 16);
    plinthGroup.add(makeMesh('shield_plinth_emitter', emitterGeo, matCore, false));
    emitterGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.052 * S, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`shield_plinth_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.92, 0.013 * S, Math.sin(ang) * L.rPlinth * 0.92);
        foot.rotation.y = -ang + Math.PI * 0.5;
        plinthGroup.add(foot);
    }
    footGeo.dispose();

    const pylonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.012 * S], [L.rPylon * 1.45, L.plinthH - 0.012 * S],
        [L.rPylon * 0.92, L.plinthH + L.pylonH * 0.45],
        [L.rPylon * 1.15, L.plinthH + L.pylonH + 0.018 * S],
        [0, L.plinthH + L.pylonH + 0.018 * S]
    ], 12));
    plinthGroup.add(markNamedPart(makeMesh('shield_cradle_pylon', pylonGeo, matMetal)));
    pylonGeo.dispose();

    const shieldBodyGroup = makeGroup('shield_body_group');
    animGroup.add(shieldBodyGroup);

    const makeHeaterContour = (wHalf, hHalf, inset = 0) => {
        const w = Math.max(0.02 * S, wHalf - inset);
        const h = Math.max(0.02 * S, hHalf - inset);
        return [
            [0, -h],
            [w * 0.62, -h * 0.56],
            [w, 0.02 * h],
            [w * 0.96, h * 0.72],
            [w * 0.54, h * 0.96],
            [0, h],
            [-w * 0.54, h * 0.96],
            [-w * 0.96, h * 0.72],
            [-w, 0.02 * h],
            [-w * 0.62, -h * 0.56]
        ];
    };

    const framePts = makeHeaterContour(L.shieldW * 0.5, L.shieldH * 0.5, 0);
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.shieldD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }));
    const frameMesh = markNamedPart(makeMesh('shield_outer_frame', frameGeo, matMetal));
    frameMesh.position.set(0, L.shieldCenterY, 0);
    shieldBodyGroup.add(frameMesh);
    frameGeo.dispose();

    const facePts = makeHeaterContour(L.shieldW * 0.5, L.shieldH * 0.5, 0.028 * S);
    const faceGeo = makeBeveledExtrude(facePts, 0.020 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const faceMesh = markNamedPart(makeMesh('shield_front_plate', faceGeo, matEnamel));
    faceMesh.position.set(0, L.shieldCenterY, L.shieldD * 0.5 + 0.004 * S);
    shieldBodyGroup.add(faceMesh);
    faceGeo.dispose();

    const rearPts = makeHeaterContour(L.shieldW * 0.5, L.shieldH * 0.5, 0.032 * S);
    const rearGeo = makeBeveledExtrude(rearPts, 0.018 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const rearMesh = markNamedPart(makeMesh('shield_rear_plate', rearGeo, matTrim));
    rearMesh.position.set(0, L.shieldCenterY, -(L.shieldD * 0.5 + 0.004 * S));
    shieldBodyGroup.add(rearMesh);
    rearGeo.dispose();

    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.42, L.shieldH * 0.34, 0.036 * S, 0.008 * S, 2, 2.3));
    const packMesh = markNamedPart(makeMesh('shield_rear_pack', packGeo, matMetal));
    packMesh.position.set(0, L.shieldCenterY + 0.015 * S, -(L.shieldD * 0.5 + 0.020 * S));
    shieldBodyGroup.add(packMesh);
    packGeo.dispose();

    for (const [idx, yOff] of [[1, 0.065 * S], [2, -0.055 * S]]) {
        const strapPts = [
            [-L.shieldW * 0.28, L.shieldCenterY + yOff, -(L.shieldD * 0.5 + 0.006 * S)],
            [-L.shieldW * 0.14, L.shieldCenterY + yOff, -(L.shieldD * 0.5 + 0.044 * S)],
            [L.shieldW * 0.14, L.shieldCenterY + yOff, -(L.shieldD * 0.5 + 0.044 * S)],
            [L.shieldW * 0.28, L.shieldCenterY + yOff, -(L.shieldD * 0.5 + 0.006 * S)]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
        shieldBodyGroup.add(makeMesh(`shield_rear_strap_${idx}`, strapGeo, matLeather));
        strapGeo.dispose();
    }

    const ribVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.shieldH * 0.32, 0.016 * S, 0.004 * S, 2, 2.4));
    const ribTop = makeMesh('shield_rib_top', ribVertGeo, matMetal);
    ribTop.position.set(0, L.shieldCenterY + L.rBezel + L.shieldH * 0.12, L.shieldD * 0.5 + 0.015 * S);
    shieldBodyGroup.add(ribTop);
    const ribBot = makeMesh('shield_rib_bot', ribVertGeo, matMetal);
    ribBot.position.set(0, L.shieldCenterY - L.rBezel - L.shieldH * 0.13, L.shieldD * 0.5 + 0.015 * S);
    shieldBodyGroup.add(ribBot);
    ribVertGeo.dispose();

    const ribHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW * 0.28, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const ribSide = makeMesh(`shield_rib_${side}`, ribHorizGeo, matMetal);
        ribSide.position.set(sgn * (L.rBezel + L.shieldW * 0.11), L.shieldCenterY, L.shieldD * 0.5 + 0.015 * S);
        shieldBodyGroup.add(ribSide);
    }
    ribHorizGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBezel * 1.05, 0], [L.rBezel, 0.018 * S],
        [L.rBezel * 0.80, 0.024 * S], [L.rBezel * 0.68, 0.010 * S], [0, 0.010 * S]
    ], 16));
    const bezelMesh = markNamedPart(makeMesh('shield_core_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.shieldCenterY, L.shieldD * 0.5 + 0.008 * S);
    shieldBodyGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', shieldBodyGroup, [0, L.shieldCenterY, L.coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    });
    const rawOcta = new THREE.OctahedronGeometry(L.rCore, 0);
    rawOcta.scale(1.0, 1.18, 0.65);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawOcta));
    corePivot.add(markNamedPart(makeMesh('shield_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rBezel * 0.76, 0.006 * S],
        [L.rBezel * 0.62, 0.024 * S], [L.rBezel * 0.28, 0.032 * S], [0, 0.034 * S]
    ], 14);
    const lensMesh = makeMesh('shield_core_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, L.shieldCenterY, L.shieldD * 0.5 + 0.014 * S);
    shieldBodyGroup.add(lensMesh);
    lensGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss * 0.94, 0.014 * S], [0, 0.014 * S]
    ], 16));
    const bossMesh = markNamedPart(makeMesh('shield_crest_boss', bossGeo, matMetal));
    bossMesh.rotation.x = -Math.PI * 0.5;
    bossMesh.position.set(0, L.shieldCenterY + 0.015 * S, -(L.shieldD * 0.5 + 0.034 * S));
    shieldBodyGroup.add(bossMesh);
    bossGeo.dispose();

    const decalDiam = L.rBoss * 1.65;
    mountSurfaceDecal('shield_crest_decal', bossMesh, matCrestDecal, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: shieldBodyGroup
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [L.shieldW * 0.38, L.shieldH * 0.36],
        [-L.shieldW * 0.38, L.shieldH * 0.36],
        [L.shieldW * 0.42, -L.shieldH * 0.04],
        [-L.shieldW * 0.42, -L.shieldH * 0.04],
        [L.shieldW * 0.22, -L.shieldH * 0.32],
        [-L.shieldW * 0.22, -L.shieldH * 0.32]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`shield_rim_rivet_${idx + 1}`, rivetGeo, matMetal);
        riv.position.set(rx, L.shieldCenterY + ry, L.shieldD * 0.5 + 0.010 * S);
        shieldBodyGroup.add(riv);
    }
    rivetGeo.dispose();

    if (hasCornerWings) {
        const wingPts = [
            [0, -0.025 * S], [0.068 * S, 0.012 * S], [0.088 * S, 0.068 * S],
            [0.042 * S, 0.082 * S], [-0.012 * S, 0.036 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.026 * S, 0.006 * S, {
            axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        }));
        const ventGeo = makeRoundedBox(0.038 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wGeo = wingGeo.clone();
            if (sgn < 0) {
                wGeo.scale(-1, 1, 1);
                const idx = wGeo.index;
                if (idx) {
                    const arr = idx.array;
                    for (let i = 0; i < arr.length; i += 3) {
                        const tmp = arr[i + 1];
                        arr[i + 1] = arr[i + 2];
                        arr[i + 2] = tmp;
                    }
                    idx.needsUpdate = true;
                }
            }
            const wing = markNamedPart(makeMesh(`shield_wing_${side}`, wGeo, matMetal));
            wing.position.set(sgn * (L.shieldW * 0.44), L.shieldCenterY + L.shieldH * 0.26, 0);
            shieldBodyGroup.add(wing);
            wGeo.dispose();

            const vent = makeMesh(`shield_wing_vent_${side}`, ventGeo, matCore, false);
            vent.position.set(sgn * (L.shieldW * 0.54), L.shieldCenterY + L.shieldH * 0.34, 0.010 * S);
            vent.rotation.z = sgn * 0.52;
            shieldBodyGroup.add(vent);
        }
        wingGeo.dispose();
        ventGeo.dispose();
    }

    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shieldCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22] });
        const ring1Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring1Pts, L.rTube, 24, 6, { closed: true, profile: 'strap', aspect: 0.6 }));
        const ring1Mesh = markNamedPart(makeMesh('orbit_ring_1', ring1Geo, matRing, false));
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const node = makeMesh(`orbit_node_${i + 1}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            node.userData.allowFloat = true;
            ring1Off.add(node);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.shieldCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -12, spinAxis: 'y' }
        });
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.30, 0, -0.24] });
        const ring2Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring2Pts, L.rTube * 0.85, 24, 6, { closed: true, profile: 'round' }));
        const ring2Mesh = markNamedPart(makeMesh('orbit_ring_2', ring2Geo, matMetal, false));
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + Math.PI * 0.5;
            const node = makeMesh(`orbit_node_${i + 3}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            node.userData.allowFloat = true;
            ring2Off.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.shieldCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(shieldBodyGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthGroup, { name: 'col_shield_plinth', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}