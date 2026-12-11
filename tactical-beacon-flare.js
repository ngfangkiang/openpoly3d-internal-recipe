// Asset: tactical_beacon_flare | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi tactical hardware
// Pivot: bottom-center (auto-bottom) | Forward: +Z | Up: +Y

export const meta = {
    id: 'tactical_beacon_flare',
    name: 'Tactical Beacon Flare',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'deployable_beacon', 'signal_flare'],
    sceneTags: ['tactical', 'beacon', 'flare', 'signal', 'strobe', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'stealth_slate', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        hasCommMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Strobe Beacon',
            values: { colorway: 'rescue_orange', accentColor: '', bodyHeight: 1.0, hasRollCage: true, hasCommMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Signal Flare',
            values: { colorway: 'tactical_olive', accentColor: '', bodyHeight: 0.80, hasRollCage: false, hasCommMast: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Drop-Zone Beacon',
            values: { colorway: 'arctic_cobalt', accentColor: '', bodyHeight: 1.22, hasRollCage: true, hasCommMast: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Extraction Strobe',
            values: { colorway: 'stealth_slate', accentColor: '#FF3B6B', bodyHeight: 1.05, hasRollCage: true, hasCommMast: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Recon Canister',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', bodyHeight: 0.95, hasRollCage: false, hasCommMast: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'field_medkit_case', 'recon_drone_pod', 'signal_flare_pistol'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'stealth_slate', 'arctic_cobalt'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.80, 1.25, 1.0);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const hasCommMast = options.hasCommMast !== undefined ? Boolean(options.hasCommMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasRollCage, hasCommMast, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rescue_orange: { primary: '#E0622D', metal: '#56616E', flare: '#FF9E2C', led: '#00E5FF' },
        tactical_olive: { primary: '#4D6147', metal: '#434B54', flare: '#FF3B6B', led: '#56E39F' },
        stealth_slate: { primary: '#3D4654', metal: '#6E7A8A', flare: '#00E5FF', led: '#FF9E2C' },
        arctic_cobalt: { primary: '#2F6FD6', metal: '#9AA8B8', flare: '#00E5FF', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const flareHex = resolveHex(accentColor, pal.flare);

    const baseH = 0.048 * S;
    const bodyH = 0.205 * S * bodyHeight;
    const collarH = 0.036 * S;
    const emitterH = 0.145 * S * (0.85 + 0.15 * bodyHeight);
    const crownH = 0.034 * S;
    const emitterBotY = baseH + bodyH + collarH;
    const crownBotY = emitterBotY + emitterH;
    const crownTopY = crownBotY + crownH;

    const L = strictLayout({
        S,
        bodyHeight,
        rBase: 0.132 * S,
        rBody: 0.098 * S,
        rGrip: 0.105 * S,
        rCollar: 0.112 * S,
        rGlass: 0.086 * S,
        rCore: 0.040 * S,
        rCage: 0.106 * S,
        rCrown: 0.098 * S,
        rAntenna: 0.008 * S,
        baseH,
        bodyH,
        collarH,
        emitterH,
        crownH,
        emitterBotY,
        coreY: emitterBotY + emitterH * 0.50,
        crownBotY,
        crownTopY,
        totalH: crownTopY + (hasRollCage ? 0.056 * S : 0)
    });

    const matPrimary = makeMat('mat_beacon_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_beacon_rubber', 'secondary_trim', {
        color: '#2A2F37', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: flareHex, roughness: 0.14, metalness: 0.05,
        emissive: flareHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: flareHex, dayEmissiveIntensity: 0.45,
        nightEmissive: flareHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLed = makeMat('mat_beacon_led', 'emissive_core', {
        color: pal.led, roughness: 0.16, metalness: 0.05,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.25
    });

    const matScreenDecal = makeCanvasDecal('mat_beacon_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1720';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(w * 0.05, h * 0.06, w * 0.90, h * 0.88);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.10, h * 0.14, w * 0.80, h * 0.16);
        ctx.fillStyle = '#0D1720';
        ctx.font = `bold ${Math.round(h * 0.11)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BEACON MK-IV', w * 0.5, h * 0.225, w * 0.76);
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.fillText('CH-09 LOCK', w * 0.5, h * 0.48, w * 0.80);
        const bars = [0.35, 0.55, 0.78, 0.95, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bx = w * (0.14 + i * 0.155);
            const bh = h * 0.24 * bars[i];
            ctx.fillStyle = i >= 3 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(bx, h * 0.86 - bh, w * 0.11, bh);
        }
    }, {
        width: 512, height: 384, roughness: 0.18, metalness: 0.05, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.75
    });

    const matCrownDecal = makeCanvasDecal('mat_beacon_crown_stencil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.28, cy + Math.sin(a) * rad * 0.28);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
            ctx.stroke();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.42, metalness: 0.08, clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.flare);
        if (matByName.mat_beacon_primary) matByName.mat_beacon_primary.color.set(p.primary);
        if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(g);
            setDayEmissive(matByName.mat_beacon_core, g, 0.45);
            setNightEmissive(matByName.mat_beacon_core, g, 1.55);
        }
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(p.led);
            setDayEmissive(matByName.mat_beacon_led, p.led, 0.30);
            setNightEmissive(matByName.mat_beacon_led, p.led, 1.25);
        }
    });

    // 1. Weighted Base Plinth & Stabilizer Outrigger Feet
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase, 0.012 * S],
        [L.rBase * 0.96, L.baseH * 0.72], [L.rBody * 1.06, L.baseH], [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('beacon_base_plinth', basePlinthGeo, matMetal)));
    basePlinthGeo.dispose();

    const baseBumperGeo = makeLatheProfile([
        [0, 0.002 * S], [L.rBase * 1.03, 0.004 * S], [L.rBase * 1.05, L.baseH * 0.44],
        [L.rBase * 0.98, L.baseH * 0.56], [0, L.baseH * 0.56]
    ], 16);
    animGroup.add(makeMesh('beacon_base_bumper', baseBumperGeo, matRubber));
    baseBumperGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.068 * S, 0.008 * S, 2, 2.3));
    const boltGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const foot = makeMesh(`beacon_stabilizer_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(c * (L.rBase * 0.88), 0.018 * S, s * (L.rBase * 0.88));
        foot.rotation.y = Math.atan2(c, s);
        animGroup.add(foot);

        const bolt = makeMesh(`beacon_base_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(c * (L.rBase * 0.90), 0.036 * S, s * (L.rBase * 0.90));
        animGroup.add(bolt);
    }
    footGeo.dispose();

    // 2. Main Armored Canister & Knurled Rubber Grip
    const bodyBotY = L.baseH - 0.008 * S;
    const bodyTopY = L.baseH + L.bodyH + 0.008 * S;
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bodyBotY], [L.rBody * 1.02, bodyBotY], [L.rBody, L.baseH + L.bodyH * 0.14],
        [L.rBody, L.baseH + L.bodyH * 0.86], [L.rBody * 1.04, bodyTopY], [0, bodyTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('beacon_main_canister', bodyGeo, matPrimary)));
    bodyGeo.dispose();

    const gripBotY = L.baseH + L.bodyH * 0.16;
    const gripTopY = L.baseH + L.bodyH * 0.46;
    const gripGeo = makeLatheProfile([
        [0, gripBotY], [L.rGrip, gripBotY + 0.006 * S], [L.rGrip, gripTopY - 0.006 * S], [0, gripTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('beacon_knurled_grip', gripGeo, matRubber)));
    gripGeo.dispose();

    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + L.bodyH - 0.004 * S], [L.rCollar, L.baseH + L.bodyH],
        [L.rCollar * 1.02, L.emitterBotY - 0.006 * S], [L.rGlass * 1.10, L.emitterBotY + 0.004 * S],
        [0, L.emitterBotY + 0.004 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('beacon_emitter_collar', midCollarGeo, matMetal)));
    midCollarGeo.dispose();

    // 3. Front Recessed Telemetry Panel (+Z) & Canvas Screen Decal
    const panelY = L.baseH + L.bodyH * 0.68;
    const frontHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.112 * S, 0.088 * S, 0.036 * S, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }));
    const frontHousing = makeMesh('beacon_telemetry_housing', frontHousingGeo, matMetal);
    frontHousing.position.set(0, panelY, L.rBody - 0.004 * S);
    animGroup.add(markNamedPart(frontHousing));
    frontHousingGeo.dispose();

    const screenBackGeo = makeRoundedBox(0.086 * S, 0.062 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    const screenBack = makeMesh('beacon_screen_plate', screenBackGeo, matRubber);
    screenBack.position.set(0, panelY, L.rBody + 0.005 * S);
    animGroup.add(screenBack);
    screenBackGeo.dispose();

    mountSurfaceDecal('beacon_screen_decal', screenBack, matScreenDecal, [0.078 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    // 4. Rear Battery Latch, Status LEDs & Carabiner D-Ring (-Z)
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.096 * S, 0.036 * S, 0.010 * S, 2, 2.3));
    const rearPack = makeMesh('beacon_rear_battery_pack', rearPackGeo, matMetal);
    rearPack.position.set(0, L.baseH + L.bodyH * 0.64, -(L.rBody - 0.002 * S));
    animGroup.add(markNamedPart(rearPack));
    rearPackGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.2));
    const latch = makeMesh('beacon_rear_latch', latchGeo, matBrass);
    latch.position.set(0, L.baseH + L.bodyH * 0.84, -(L.rBody + 0.012 * S));
    animGroup.add(latch);
    latchGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, lx] of [[-0.020 * S, 1], [0.020 * S, 2]].map(([x, i]) => [i, x])) {
        const pip = makeMesh(`beacon_rear_led_${idx}`, ledGeo, matLed, false);
        pip.position.set(lx, L.baseH + L.bodyH * 0.52, -(L.rBody + 0.015 * S));
        animGroup.add(pip);
    }
    ledGeo.dispose();

    const dRingPts = [];
    for (let k = 0; k <= 8; k++) {
        const t = (k / 8) * Math.PI;
        dRingPts.push([Math.cos(t) * 0.026 * S, -Math.sin(t) * 0.028 * S, -Math.sin(t) * 0.014 * S]);
    }
    const dRingGeo = makeTaperedTube(dRingPts, 0.0055 * S, 12, 6, { profile: 'round' });
    const dRing = makeMesh('beacon_rear_carabiner', dRingGeo, matBrass);
    dRing.position.set(0, L.baseH + L.bodyH * 0.34, -(L.rGrip - 0.004 * S));
    animGroup.add(dRing);
    dRingGeo.dispose();

    // 5. Side Heat-Sink Louvers (±X) & Right-Side Safety Pull-Pin (-X)
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.072 * S, 0.052 * S, 0.005 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const louver = makeMesh(`beacon_heatsink_${side}`, louverGeo, matRubber);
        louver.position.set(sgn * (L.rBody - 0.002 * S), L.baseH + L.bodyH * 0.68, 0);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const pinStemGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const pinStem = makeMesh('beacon_safety_pin_stem', pinStemGeo, matBrass);
    pinStem.position.set(-(L.rCollar - 0.002 * S), L.baseH + L.bodyH + L.collarH * 0.50, 0.012 * S);
    animGroup.add(pinStem);
    pinStemGeo.dispose();

    const pullRingPts = [];
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        pullRingPts.push([
            -(L.rCollar + 0.022 * S) - Math.cos(a) * 0.018 * S,
            L.baseH + L.bodyH + L.collarH * 0.50 + Math.sin(a) * 0.018 * S,
            0.012 * S
        ]);
    }
    const pullRingGeo = makeTaperedTube(pullRingPts, 0.0045 * S, 14, 6, { profile: 'round', closed: true });
    animGroup.add(markNamedPart(makeMesh('beacon_safety_pull_ring', pullRingGeo, matBrass)));
    pullRingGeo.dispose();

    // 6. Articulated Energy Core (core_pivot) Inside Emitter Chamber
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 24,
            spinAxis: 'y',
            bobAmpMeters: 0.006 * S,
            bobHz: 1.2
        }
    });

    const coreRodH = L.emitterH * 0.72;
    const coreRodGeo = makeLatheProfile([
        [0, -coreRodH * 0.5], [L.rCore * 0.78, -coreRodH * 0.5],
        [L.rCore, -coreRodH * 0.18], [L.rCore, coreRodH * 0.18],
        [L.rCore * 0.78, coreRodH * 0.5], [0, coreRodH * 0.5]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('beacon_plasma_core', coreRodGeo, matCore, false)));
    coreRodGeo.dispose();

    const crystalRaw = new THREE.OctahedronGeometry(L.rCore * 1.18, 0);
    const crystalGeo = makeFaceted(crystalRaw);
    crystalGeo.scale(1.0, 1.35, 1.0);
    corePivot.add(makeMesh('beacon_core_prism', crystalGeo, matCore, false));
    crystalGeo.dispose();

    const elecGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rCore * 1.26, -0.010 * S], [L.rCore * 1.26, 0.010 * S], [0, 0.010 * S]
    ], 12));
    for (const [tag, ey] of [['bot', -coreRodH * 0.44], ['top', coreRodH * 0.44]]) {
        const elec = makeMesh(`beacon_electrode_${tag}`, elecGeo, matBrass);
        elec.position.y = ey;
        corePivot.add(elec);
    }
    elecGeo.dispose();

    // 7. Outer Fresnel Polycarbonate Glass Dome & Top Armored Crown
    const glassGeo = makeLatheProfile([
        [0, L.emitterBotY - 0.006 * S], [L.rGlass, L.emitterBotY - 0.006 * S],
        [L.rGlass * 1.03, L.emitterBotY + L.emitterH * 0.25],
        [L.rGlass * 0.99, L.emitterBotY + L.emitterH * 0.50],
        [L.rGlass * 1.03, L.emitterBotY + L.emitterH * 0.75],
        [L.rGlass, L.crownBotY + 0.008 * S], [0, L.crownBotY + 0.008 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('beacon_fresnel_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownBotY - 0.004 * S], [L.rCrown * 1.02, L.crownBotY],
        [L.rCrown, L.crownBotY + L.crownH * 0.72], [L.rCrown * 0.84, L.crownTopY], [0, L.crownTopY]
    ], 18));
    const crownMesh = makeMesh('beacon_top_crown', crownGeo, matPrimary);
    animGroup.add(markNamedPart(crownMesh));
    crownGeo.dispose();

    const crownDecalSize = L.rCrown * 1.38;
    mountSurfaceDecal('beacon_crown_decal', crownMesh, matCrownDecal, [crownDecalSize, crownDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    // 8. Structure Knob A: Protective 4-Bar Steel Roll Cage & Top Carry Bail
    if (hasRollCage) {
        const guardRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCrown * 0.96, L.crownBotY - 0.004 * S], [L.rCage * 1.05, L.crownBotY - 0.004 * S],
            [L.rCage * 1.05, L.crownBotY + 0.018 * S], [L.rCrown * 0.96, L.crownBotY + 0.018 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('beacon_cage_crown_ring', guardRingGeo, matMetal)));
        guardRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const strutPts = [
                [c * (L.rCollar * 0.96), L.emitterBotY - 0.016 * S, s * (L.rCollar * 0.96)],
                [c * L.rCage, L.emitterBotY + L.emitterH * 0.16, s * L.rCage],
                [c * (L.rCage + 0.004 * S), L.coreY, s * (L.rCage + 0.004 * S)],
                [c * L.rCage, L.emitterBotY + L.emitterH * 0.84, s * L.rCage],
                [c * (L.rCrown * 0.98), L.crownBotY + 0.010 * S, s * (L.rCrown * 0.98)]
            ];
            const strutGeo = makeTaperedTube(strutPts, 0.0085 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`beacon_cage_bar_${i + 1}`, strutGeo, matMetal));
            strutGeo.dispose();

            const cBolt = makeMesh(`beacon_crown_bolt_${i + 1}`, boltGeo, matBrass);
            cBolt.position.set(c * (L.rCage * 0.98), L.crownBotY + 0.020 * S, s * (L.rCage * 0.98));
            animGroup.add(cBolt);
        }

        const bailPts = [
            [-L.rCrown * 0.72, L.crownTopY - 0.014 * S, 0],
            [-L.rCrown * 0.68, L.crownTopY + 0.044 * S, 0],
            [0, L.crownTopY + 0.054 * S, 0],
            [L.rCrown * 0.68, L.crownTopY + 0.044 * S, 0],
            [L.rCrown * 0.72, L.crownTopY - 0.014 * S, 0]
        ];
        const bailGeo = makeTaperedTube(bailPts, 0.008 * S, 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('beacon_carry_bail', bailGeo, matMetal)));
        bailGeo.dispose();

        const bailGripGeo = makeRoundedBox(L.rCrown * 0.82, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.3);
        const bailGrip = makeMesh('beacon_bail_grip', bailGripGeo, matRubber);
        bailGrip.position.set(0, L.crownTopY + 0.052 * S, 0);
        animGroup.add(bailGrip);
        bailGripGeo.dispose();
    }
    boltGeo.dispose();

    // 9. Structure Knob B: Asymmetric Side Comm Mast (+X) & Booster Cell
    if (hasCommMast) {
        const mountX = L.rCollar + 0.008 * S;
        const mountY = L.emitterBotY - 0.010 * S;
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.034 * S, 0.006 * S, 2, 2.3));
        const bracket = makeMesh('beacon_comm_bracket', bracketGeo, matMetal);
        bracket.position.set(mountX - 0.006 * S, mountY, -0.010 * S);
        animGroup.add(markNamedPart(bracket));
        bracketGeo.dispose();

        const coilGeo = makeLatheProfile([
            [0, mountY + 0.012 * S], [0.013 * S, mountY + 0.012 * S],
            [0.015 * S, mountY + 0.024 * S], [0.011 * S, mountY + 0.032 * S],
            [0.014 * S, mountY + 0.042 * S], [0, mountY + 0.044 * S]
        ], 10);
        const coil = makeMesh('beacon_antenna_coil', coilGeo, matBrass);
        coil.position.set(mountX + 0.004 * S, 0, -0.010 * S);
        animGroup.add(coil);
        coilGeo.dispose();

        const mastTopY = L.crownTopY + 0.088 * S;
        const mastPts = [
            [mountX + 0.004 * S, mountY + 0.038 * S, -0.010 * S],
            [mountX + 0.012 * S, L.coreY + 0.02 * S, -0.014 * S],
            [mountX + 0.020 * S, mastTopY, -0.018 * S]
        ];
        const mastGeo = makeTaperedTube(mastPts, [L.rAntenna * 1.1, L.rAntenna * 0.72, L.rAntenna * 0.45], 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('beacon_comm_whip', mastGeo, matRubber)));
        mastGeo.dispose();

        const tipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const tipBead = makeMesh('beacon_antenna_tip', tipGeo, matCore, false);
        tipBead.position.set(mountX + 0.020 * S, mastTopY + 0.004 * S, -0.018 * S);
        animGroup.add(tipBead);
        tipGeo.dispose();

        const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.baseH + 0.014 * S], [0.022 * S, L.baseH + 0.014 * S],
            [0.024 * S, L.baseH + L.bodyH * 0.48], [0.018 * S, L.baseH + L.bodyH * 0.56],
            [0, L.baseH + L.bodyH * 0.56]
        ], 12));
        const auxCell = makeMesh('beacon_aux_cell', cellGeo, matPrimary);
        auxCell.position.set(L.rBody + 0.008 * S, 0, -0.026 * S);
        animGroup.add(auxCell);
        cellGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', animGroup, [0, L.crownTopY + 0.010 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_beacon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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