// Asset: tactical_smoke_grenade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tactical_smoke_grenade',
    name: 'Tactical Smoke Grenade',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_throwable', 'smoke_emitter'],
    sceneTags: ['grenade', 'smoke', 'tactical', 'military', 'pickup', 'loot', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        smokeColor: { type: 'select', group: 'style', default: 'emerald', options: ['emerald', 'crimson', 'amber', 'cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 0.32, min: 0.26, max: 0.40, step: 0.02 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        leverOpen: { type: 'number', group: 'structure', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'M18 Emerald Smoke', values: { smokeColor: 'emerald', accentColor: '', canisterHeight: 0.32, hasSafetyGuard: true, leverOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Signal Mini', values: { smokeColor: 'amber', accentColor: '', canisterHeight: 0.26, hasSafetyGuard: false, leverOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Screening Canister', values: { smokeColor: 'crimson', accentColor: '', canisterHeight: 0.40, hasSafetyGuard: true, leverOpen: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Night Beacon', values: { smokeColor: 'cobalt', accentColor: '#00E5FF', canisterHeight: 0.34, hasSafetyGuard: true, leverOpen: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Field Smoke', values: { smokeColor: 'crimson', accentColor: '#FF3B6B', canisterHeight: 0.30, hasSafetyGuard: false, leverOpen: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_medkit_pouch', 'field_radio_transceiver', 'tactical_ammo_crate', 'smoke_plume_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeRoundedBox, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const smokeColor = pick(options.smokeColor, ['emerald', 'crimson', 'amber', 'cobalt'], 'emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.26, 0.40, 0.32);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const leverOpen = clamp(options.leverOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ smokeColor, accentColor, canisterHeight, hasSafetyGuard, leverOpen, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        emerald: { body: '#4A5D46', band: '#3B8C5A', led: '#2EE67B', rubber: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', code: 'M18-GRN' },
        crimson: { body: '#4B5058', band: '#C93B4B', led: '#FF3B6B', rubber: '#282C33', steel: '#B8C4D0', brass: '#D4A24C', code: 'M18-RED' },
        amber: { body: '#7A6E58', band: '#D98E2B', led: '#FF9E2C', rubber: '#332E28', steel: '#C2CDD8', brass: '#D4A24C', code: 'M18-YLW' },
        cobalt: { body: '#3F4B5C', band: '#2F6FD6', led: '#00E5FF', rubber: '#262B34', steel: '#C2CDD8', brass: '#D4A24C', code: 'M18-BLU' }
    };
    const pal = PALETTES[smokeColor] || PALETTES.emerald;
    const bandHex = resolveHex(accentColor, pal.band);
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        rBody: 0.088 * S,
        bodyH: canisterHeight * S,
        baseH: 0.032 * S,
        capH: 0.036 * S,
        rFuze: 0.034 * S,
        fuzeH: 0.072 * S,
        fuzeBaseY: canisterHeight * S + 0.036 * S * 0.55,
        fuzeTopY: canisterHeight * S + 0.036 * S * 0.55 + 0.072 * S,
        rRing: 0.034 * S,
        rVent: 0.015 * S,
        hasSafetyGuard,
        leverOpen
    });

    const matBody = makeMat('mat_grenade_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_grenade_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_grenade_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_grenade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBand = makeMat('mat_grenade_band', 'cloth_accent', {
        color: bandHex, roughness: 0.44, metalness: 0.06
    });
    const matLed = makeMat('mat_grenade_led', 'emissive_core', {
        color: ledHex, roughness: 0.10, metalness: 0.12,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.smokeColor] || PALETTES.emerald;
        const bHex = rHex(applied.accentColor, p.band);
        const gHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_grenade_body) matByName.mat_grenade_body.color.set(p.body);
        if (matByName.mat_grenade_rubber) matByName.mat_grenade_rubber.color.set(p.rubber);
        if (matByName.mat_grenade_band) matByName.mat_grenade_band.color.set(bHex);
        if (matByName.mat_grenade_led) {
            matByName.mat_grenade_led.color.set(gHex);
            setDayEmissive(matByName.mat_grenade_led, gHex, 0.25);
            setNightEmissive(matByName.mat_grenade_led, gHex, 1.55);
        }
    });

    // Primary canister body (watertight lathe)
    const bodyGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBody * 0.92, 0.008 * S],
        [L.rBody, L.baseH],
        [L.rBody, L.bodyH - 0.012 * S],
        [L.rBody * 0.94, L.bodyH + 0.010 * S],
        [L.rBody * 0.84, L.bodyH + L.capH],
        [0, L.bodyH + L.capH]
    ], 24);
    const bodyMesh = markNamedPart(makeMesh('grenade_canister_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Shock-absorbing rubber base bumper (flat on y = 0)
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.96, 0],
        [L.rBody * 1.07, 0.006 * S],
        [L.rBody * 1.07, L.baseH - 0.005 * S],
        [L.rBody * 0.99, L.baseH + 0.004 * S],
        [0, L.baseH * 0.45]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('grenade_base_bumper', baseGeo, matRubber)));
    baseGeo.dispose();

    // Upper metallic crimped shoulder collar
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, L.bodyH - 0.022 * S],
        [L.rBody * 1.06, L.bodyH - 0.014 * S],
        [L.rBody * 1.06, L.bodyH + 0.004 * S],
        [L.rBody * 0.96, L.bodyH + L.capH * 0.62],
        [L.rBody * 0.82, L.bodyH + L.capH * 0.62]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('grenade_shoulder_collar', shoulderGeo, matMetal)));
    shoulderGeo.dispose();

    // Lower-mid rubber grip sleeve + 8 molded grip ribs
    const gripBotY = L.bodyH * 0.20;
    const gripTopY = L.bodyH * 0.50;
    const gripGeo = makeLatheProfile([
        [L.rBody * 0.99, gripBotY],
        [L.rBody + 0.006 * S, gripBotY + 0.005 * S],
        [L.rBody + 0.006 * S, gripTopY - 0.005 * S],
        [L.rBody * 0.99, gripTopY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('grenade_grip_sleeve', gripGeo, matRubber)));
    gripGeo.dispose();

    const ribH = (gripTopY - gripBotY) * 0.78;
    const ribGeo = makeRoundedBox(0.012 * S, ribH, 0.012 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const rib = makeMesh(`grenade_grip_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(Math.cos(ang) * (L.rBody + 0.007 * S), (gripBotY + gripTopY) * 0.5, Math.sin(ang) * (L.rBody + 0.007 * S));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Tactical identification color band (strictly >= 0.006 * S proud of rBody)
    const bandBotY = L.bodyH * 0.58;
    const bandTopY = L.bodyH * 0.84;
    const bandGeo = makeLatheProfile([
        [L.rBody * 0.99, bandBotY],
        [L.rBody + 0.0065 * S, bandBotY + 0.004 * S],
        [L.rBody + 0.0065 * S, bandTopY - 0.004 * S],
        [L.rBody * 0.99, bandTopY]
    ], 24);
    const colorBandMesh = markNamedPart(makeMesh('grenade_color_band', bandGeo, matBand));
    animGroup.add(colorBandMesh);
    bandGeo.dispose();

    // Front tactical stencil decal on color band
    const matFrontStencil = makeCanvasDecal('mat_grenade_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(20, 24, 28, 0.88)';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(8, 8, w - 16, 8);
        ctx2d.fillRect(8, h - 16, w - 16, 8);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SMOKE', w * 0.5, h * 0.39, w - 28);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText(`${pal.code} · TAC`, w * 0.5, h * 0.70, w - 28);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('grenade_front_stencil', colorBandMesh, matFrontStencil, [0.096 * S, (bandTopY - bandBotY) * 0.74], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Back-view recessed caution plate + decal (back_34 detail)
    const plaqueH = (bandTopY - bandBotY) * 0.78;
    const backPlaqueGeo = makeRecessedPanel(0.072 * S, plaqueH, 0.014 * S, 0.006 * S, 0.005 * S, 0.002 * S, { face: '-z' });
    const backPlaque = markNamedPart(makeMesh('grenade_back_plaque', backPlaqueGeo, matMetal));
    backPlaque.position.set(0, (bandBotY + bandTopY) * 0.5, -(L.rBody + 0.007 * S));
    animGroup.add(backPlaque);
    backPlaqueGeo.dispose();

    const matBackStencil = makeCanvasDecal('mat_grenade_back_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 18, 0);
            ctx2d.lineTo(sx + 18 - 18, 22);
            ctx2d.lineTo(sx - 18, 22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VENT CLEAR', w * 0.5, h * 0.54, w - 24);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText('LOT 04-26', w * 0.5, h * 0.80, w - 24);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.10 });
    mountSurfaceDecal('grenade_back_decal', backPlaque, matBackStencil, [0.056 * S, plaqueH * 0.72], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.005 * S, parent: animGroup
    });

    // Top-down smoke emission vent ports (4x brass grommets + recessed inner glow discs)
    const ventRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rVent * 0.65, -0.008 * S],
        [L.rVent * 1.15, -0.008 * S],
        [L.rVent * 1.15, 0.006 * S],
        [L.rVent * 0.78, 0.009 * S],
        [L.rVent * 0.65, 0.002 * S]
    ], 12));
    const ventCoreGeo = makeLatheProfile([
        [0, -0.002 * S], [L.rVent * 0.66, -0.002 * S], [L.rVent * 0.66, 0.003 * S], [0, 0.003 * S]
    ], 12);
    const ventRingR = L.rBody * 0.60;
    const topCapY = L.bodyH + L.capH;
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const vx = Math.cos(a) * ventRingR;
        const vz = Math.sin(a) * ventRingR;
        const vent = makeMesh(`grenade_top_vent_${i + 1}`, ventRimGeo, matBrass);
        vent.position.set(vx, topCapY, vz);
        animGroup.add(vent);
        const core = makeMesh(`grenade_vent_core_${i + 1}`, ventCoreGeo, matLed, false);
        core.position.set(vx, topCapY, vz);
        animGroup.add(core);
    }
    ventRimGeo.dispose();
    ventCoreGeo.dispose();

    // Central fuze hex collar + sculpted striker housing
    const hexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rFuze * 1.24, -0.012 * S],
        [L.rFuze * 1.24, 0.024 * S],
        [L.rFuze * 1.05, 0.030 * S],
        [0, 0.030 * S]
    ], 6));
    const hexCollar = markNamedPart(makeMesh('grenade_fuze_hex_nut', hexCollarGeo, matBrass));
    hexCollar.position.set(0, L.fuzeBaseY, 0);
    animGroup.add(hexCollar);
    hexCollarGeo.dispose();

    const fuzeHeadGeo = makeRoundedBox(L.rFuze * 2.05, L.fuzeH * 0.68, L.rFuze * 1.85, 0.008 * S, 2, 2.35);
    const fuzeHead = markNamedPart(makeMesh('grenade_fuze_head', fuzeHeadGeo, matMetal));
    fuzeHead.position.set(0, L.fuzeBaseY + L.fuzeH * 0.66, 0);
    animGroup.add(fuzeHead);
    fuzeHeadGeo.dispose();

    // Hinge lugs & striker pin boss on fuze head
    const lugGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`grenade_hinge_lug_${sgn > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
        lug.position.set(L.rFuze * 0.92, L.fuzeTopY - 0.014 * S, sgn * 0.014 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const bossGeo = makeLatheProfile([
        [0, -0.012 * S], [0.012 * S, -0.012 * S], [0.012 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    bossGeo.rotateX(Math.PI * 0.5);
    const pinBoss = makeMesh('grenade_pin_boss', bossGeo, matBrass);
    pinBoss.position.set(0, L.fuzeTopY - 0.018 * S, L.rFuze * 0.82);
    animGroup.add(pinBoss);
    bossGeo.dispose();

    // Core pivot: localized top status LED beacon
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.fuzeTopY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [0.019 * S, -0.006 * S], [0.019 * S, 0.006 * S], [0.014 * S, 0.009 * S], [0, 0.009 * S]
    ], 12));
    corePivot.add(makeMesh('grenade_beacon_bezel', bezelGeo, matBrass));
    bezelGeo.dispose();

    const ledDomeGeo = new THREE.SphereGeometry(0.013 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const ledDome = markNamedPart(makeMesh('grenade_beacon_led', ledDomeGeo, matLed, false));
    ledDome.position.set(0, 0.004 * S, 0);
    corePivot.add(ledDome);
    ledDomeGeo.dispose();

    // Articulated safety lever / spoon (zeroed rest pose on lever_pivot; preview angle in lever_offset)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rFuze * 0.94, L.fuzeTopY - 0.012 * S, 0], {
        role: 'safety_lever', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [0, 75] }, defaultOpenRatio: leverOpen
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, leverOpen * 0.85] });

    const spoonDrop = L.bodyH * 0.72;
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.004 * S],
        [0.020 * S, 0.014 * S],
        [0.084 * S, -0.018 * S],
        [0.086 * S, -spoonDrop],
        [0.098 * S, -spoonDrop - 0.022 * S],
        [0.086 * S, -spoonDrop - 0.028 * S],
        [0.074 * S, -spoonDrop + 0.004 * S],
        [0.072 * S, -0.026 * S],
        [0.014 * S, 0.002 * S],
        [-0.022 * S, -0.006 * S]
    ], 0.030 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    leverOffset.add(markNamedPart(makeMesh('grenade_safety_lever', spoonGeo, matMetal)));
    spoonGeo.dispose();

    const leverPinGeo = makeLatheProfile([
        [0, -0.022 * S], [0.0055 * S, -0.022 * S], [0.0055 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    leverPinGeo.rotateX(Math.PI * 0.5);
    leverOffset.add(makeMesh('grenade_lever_hinge_pin', leverPinGeo, matBrass));
    leverPinGeo.dispose();

    // Articulated pull pin & ring (zeroed rest pose on pin_pivot; slide offset in pin_offset)
    const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [0, L.fuzeTopY - 0.018 * S, L.rFuze * 0.88], {
        role: 'safety_pin', kind: 'prismatic_slide',
        axes: ['z'], limitsMeters: { z: [0, 0.06 * S] }, defaultOpenRatio: leverOpen
    }));
    const pinOffset = makeOffsetGroup(pinPivot, 'pin_offset', { rot: [0, 0, 0], pos: [0, 0, leverOpen * 0.045 * S] });

    const pinShankGeo = makeRoundedBox(0.007 * S, 0.007 * S, 0.042 * S, 0.002 * S, 1, 2.4);
    const pinShank = makeMesh('grenade_pin_shank', pinShankGeo, matBrass);
    pinShank.position.set(0, 0, -0.004 * S);
    pinOffset.add(pinShank);
    pinShankGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(L.rRing, 0.0062 * S, 8, 20);
    const pullRing = markNamedPart(makeMesh('grenade_pull_ring', pullRingGeo, matMetal));
    pullRing.position.set(0, -0.016 * S, 0.016 * S + L.rRing * 0.82);
    pullRing.rotation.set(0.68, 0, 0);
    pinOffset.add(pullRing);
    pullRingGeo.dispose();

    // Optional structure module: tactical impact guard rails, top roll-bar & rear MOLLE belt clip
    if (hasSafetyGuard) {
        for (const [idx, ang] of [[1, Math.PI * 0.78], [2, -Math.PI * 0.78]]) {
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const rGuard = L.rBody + 0.014 * S;
            const railPts = [
                [c * (L.rBody - 0.004 * S), L.baseH * 0.85, s * (L.rBody - 0.004 * S)],
                [c * rGuard, L.baseH + 0.016 * S, s * rGuard],
                [c * rGuard, L.bodyH - 0.022 * S, s * rGuard],
                [c * (L.rBody - 0.004 * S), L.bodyH - 0.006 * S, s * (L.rBody - 0.004 * S)]
            ];
            const railGeo = makeTaperedTube(railPts, 0.0085 * S, 14, 8, { profile: 'd_trim' });
            animGroup.add(markNamedPart(makeMesh(`grenade_guard_rail_${idx}`, railGeo, matRubber)));
            railGeo.dispose();
        }

        const archPts = [
            [-L.rBody * 0.76, topCapY - 0.008 * S, -0.024 * S],
            [-L.rBody * 0.76, L.fuzeTopY + 0.022 * S, -0.020 * S],
            [-L.rFuze * 0.65, L.fuzeTopY + 0.032 * S, 0],
            [-L.rBody * 0.76, L.fuzeTopY + 0.022 * S, 0.020 * S],
            [-L.rBody * 0.76, topCapY - 0.008 * S, 0.024 * S]
        ];
        const archGeo = makeTaperedTube(archPts, 0.0075 * S, 16, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('grenade_fuze_rollbar', archGeo, matMetal)));
        archGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [-0.018 * S, 0],
            [-0.022 * S, -0.014 * S],
            [-0.022 * S, -L.bodyH * 0.36],
            [-0.030 * S, -L.bodyH * 0.42],
            [-0.020 * S, -L.bodyH * 0.44],
            [-0.012 * S, -L.bodyH * 0.34],
            [-0.012 * S, -0.010 * S],
            [0, -0.010 * S]
        ], 0.028 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        const beltClip = markNamedPart(makeMesh('grenade_belt_clip', clipGeo, matMetal));
        beltClip.position.set(0, L.bodyH * 0.54, -(L.rBody + 0.002 * S));
        animGroup.add(beltClip);
        clipGeo.dispose();
    }

    // Standard pickup socket & top smoke-emitter VFX socket
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_exhaust', animGroup, [0, topCapY + 0.010 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_grenade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}