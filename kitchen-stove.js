// Asset: kitchen_stove | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'kitchen_stove',
    name: 'Kitchen Stove',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cooking_range', 'openable_oven', 'openable_drawer', 'surface_placement'],
    sceneTags: ['stove', 'kitchen', 'oven', 'range', 'appliance', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_brass', options: ['cream_brass', 'mint_chrome', 'matte_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.04, step: 0.08 },
        hasBacksplash: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cream Brass Range', values: { colorway: 'cream_brass', accentColor: '', widthSpan: 0.86, hasBacksplash: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Stove', values: { colorway: 'mint_chrome', accentColor: '', widthSpan: 0.72, hasBacksplash: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Chef Obsidian Open', values: { colorway: 'matte_obsidian', accentColor: '', widthSpan: 1.04, hasBacksplash: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Baking Glow', values: { colorway: 'cream_brass', accentColor: '#FF9E2C', widthSpan: 0.86, hasBacksplash: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Island Slide-In Mint', values: { colorway: 'mint_chrome', accentColor: '#00E5FF', widthSpan: 0.96, hasBacksplash: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_fridge_retro', 'kitchen_island_butcher', 'kitchen_hood_vent', 'kitchen_sink_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_brass', 'mint_chrome', 'matte_obsidian'], 'cream_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.72, 1.04, 0.86);
    const hasBacksplash = options.hasBacksplash !== undefined ? Boolean(options.hasBacksplash) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBacksplash, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cream_brass: { enamel: '#F3EAD8', trim: '#D4A24C', iron: '#353B45', accent: '#C86D44', wood: '#7A4F2B', glow: '#FF9E2C' },
        mint_chrome: { enamel: '#8CC5B4', trim: '#C6D0DA', iron: '#323842', accent: '#D65A5A', wood: '#8A5B36', glow: '#FF9E2C' },
        matte_obsidian: { enamel: '#2F353E', trim: '#D4A24C', iron: '#22272F', accent: '#B84A39', wood: '#6E4726', glow: '#FF7A24' }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legH = 0.060 * S;
    const plinthH = 0.036 * S;
    const drawerH = 0.135 * S;
    const dividerH = 0.028 * S;
    const ovenH = 0.410 * S;
    const controlH = 0.116 * S;
    const cooktopH = 0.025 * S;
    const stoveH = legH + plinthH + drawerH + dividerH + ovenH + controlH + cooktopH;
    const grateH = 0.030 * S;

    const L = strictLayout({
        S,
        stoveW: widthSpan * S,
        stoveD: 0.68 * S,
        stoveH,
        legH,
        plinthH,
        drawerH,
        dividerH,
        ovenH,
        controlH,
        cooktopH,
        grateH,
        drawerBaseY: legH + plinthH,
        ovenBaseY: legH + plinthH + drawerH + dividerH,
        controlBaseY: legH + plinthH + drawerH + dividerH + ovenH,
        cooktopBaseY: legH + plinthH + drawerH + dividerH + ovenH + controlH,
        ovenDoorHingeY: legH + plinthH + drawerH + dividerH + 0.014 * S,
        doorThick: 0.030 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.26 * S,
        backsplashH: 0.23 * S,
        backsplashD: 0.075 * S,
        burnerX: widthSpan * 0.24 * S,
        burnerZ: 0.155 * S,
        rBurnerLarge: 0.072 * S,
        rBurnerSmall: 0.056 * S,
        rKnob: 0.022 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matEnamel = makeMat('mat_stove_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.08, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_stove_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.84, metalness: 0.14, microKind: 'metal'
    });
    const matHardware = makeMat('mat_stove_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_stove_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_stove_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_stove_glass', 'glass_clear', {
        color: '#9FD8F0', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_stove_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matClockDecal = makeCanvasDecal('mat_stove_clock', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3C4756';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18:45', w * 0.38, h * 0.52, w * 0.54);
        ctx.fillStyle = '#9BD8F4';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('200°C', w * 0.80, h * 0.36, w * 0.28);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = '600 26px sans-serif';
        ctx.fillText('BAKE', w * 0.80, h * 0.68, w * 0.26);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_stove_badge', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 44px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEF PRO', w * 0.5, h * 0.52, w * 0.82);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.28, metalness: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stove_enamel) matByName.mat_stove_enamel.color.set(p.enamel);
        if (matByName.mat_stove_hardware) matByName.mat_stove_hardware.color.set(p.trim);
        if (matByName.mat_stove_iron) matByName.mat_stove_iron.color.set(p.iron);
        if (matByName.mat_stove_accent) matByName.mat_stove_accent.color.set(p.accent);
        if (matByName.mat_stove_glow) {
            matByName.mat_stove_glow.color.set(g);
            setDayEmissive(matByName.mat_stove_glow, g, 0.20);
            setNightEmissive(matByName.mat_stove_glow, g, 1.55);
        }
        if (matByName.mat_stove_clock) {
            setDayEmissive(matByName.mat_stove_clock, g, 0.18);
            setNightEmissive(matByName.mat_stove_clock, g, 0.95);
        }
    });

    // 1. Feet & Base Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.016 * S], [0.024 * S, 0.034 * S],
        [0.034 * S, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]
    ], 12);
    const footPadGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.010 * S], [0, 0.010 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.stoveW * 0.5 - 0.075 * S);
            const fz = sz * (L.stoveD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`stove_foot_${tag}`, footGeo, matHardware));
            foot.position.set(fx, 0, fz);
            const pad = makeMesh(`stove_foot_pad_${tag}`, footPadGeo, matIron);
            pad.position.set(fx, 0, fz);
            animGroup.add(foot, pad);
        }
    }
    footGeo.dispose();
    footPadGeo.dispose();

    const plinth = markNamedPart(makeMesh('stove_base_plinth', makeRoundedBox(L.stoveW - 0.016 * S, L.plinthH, L.stoveD - 0.016 * S, 0.012 * S, 2, L.smooth), matIron));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Drawer Bay (Recessed Cavity) & Side Chassis Walls
    const drawerBay = makeMesh('stove_drawer_bay', makeRecessedPanel(L.stoveW, L.drawerH, L.stoveD, 0.042 * S, L.stoveD * 0.80, 0.010 * S, { upAxis: '+z' }), matEnamel);
    drawerBay.position.set(0, L.drawerBaseY + L.drawerH * 0.5, 0);
    animGroup.add(drawerBay);

    const midDivider = makeMesh('stove_mid_divider', makeRoundedBox(L.stoveW + 0.008 * S, L.dividerH, L.stoveD + 0.008 * S, 0.008 * S, 2, L.smooth), matEnamel);
    midDivider.position.set(0, L.drawerBaseY + L.drawerH + L.dividerH * 0.5, 0);
    animGroup.add(midDivider);

    // 3. Main Oven Cavity (True Recessed Interior with Racks, Baking Sheet & Glow Lamp)
    const ovenCavity = markNamedPart(makeMesh('stove_oven_body', makeRecessedPanel(L.stoveW, L.ovenH, L.stoveD, 0.056 * S, L.stoveD * 0.78, 0.014 * S, { upAxis: '+z' }), matEnamel));
    ovenCavity.position.set(0, L.ovenBaseY + L.ovenH * 0.5, 0);
    animGroup.add(ovenCavity);

    const cavityInnerW = L.stoveW - 0.125 * S;
    const cavityInnerD = L.stoveD * 0.72;
    const cavityLiner = makeMesh('stove_oven_liner', makeRecessedPanel(cavityInnerW + 0.012 * S, L.ovenH - 0.118 * S, cavityInnerD, 0.012 * S, cavityInnerD * 0.88, 0.004 * S, { upAxis: '+z' }), matIron);
    cavityLiner.position.set(0, L.ovenBaseY + L.ovenH * 0.5, L.stoveD * 0.5 - cavityInnerD * 0.5 - 0.012 * S);
    animGroup.add(cavityLiner);

    const rackLevels = [L.ovenBaseY + L.ovenH * 0.34, L.ovenBaseY + L.ovenH * 0.62];
    for (const [idx, ry] of rackLevels.entries()) {
        const rackFrame = makeMesh(`stove_oven_rack_${idx + 1}`, makeRoundedBox(cavityInnerW - 0.02 * S, 0.010 * S, cavityInnerD - 0.06 * S, 0.004 * S, 1, 2.5), matHardware);
        rackFrame.position.set(0, ry, 0.02 * S);
        animGroup.add(rackFrame);
    }

    const bakingTray = makeMesh('stove_baking_tray', makeRecessedPanel(cavityInnerW * 0.68, 0.024 * S, cavityInnerD * 0.62, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matAccent);
    bakingTray.position.set(0.02 * S, rackLevels[0] + 0.016 * S, 0.03 * S);
    animGroup.add(bakingTray);

    const ovenLamp = makeMesh('stove_oven_lamp', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    ovenLamp.position.set(0, L.ovenBaseY + L.ovenH - 0.072 * S, -L.stoveD * 0.16);
    animGroup.add(ovenLamp);

    // 4. Front Control Fascia, Rotary Knobs & Brand Badge
    const controlFascia = markNamedPart(makeMesh('stove_control_fascia', makeRoundedBox(L.stoveW + 0.010 * S, L.controlH, L.stoveD + 0.010 * S, 0.014 * S, 2, L.smooth), matEnamel));
    controlFascia.position.set(0, L.controlBaseY + L.controlH * 0.5, 0);
    animGroup.add(controlFascia);

    const fasciaStrip = makeMesh('stove_fascia_trim', makeRoundedBox(L.stoveW - 0.04 * S, L.controlH * 0.70, 0.014 * S, 0.005 * S, 1, 2.5), matIron);
    fasciaStrip.position.set(0, L.controlBaseY + L.controlH * 0.5, L.stoveD * 0.5 + 0.006 * S);
    animGroup.add(fasciaStrip);

    const badgePlate = makeMesh('stove_badge_plate', makeRoundedBox(0.115 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.5), matHardware);
    badgePlate.position.set(0, L.controlBaseY + L.controlH * 0.5, L.stoveD * 0.5 + 0.014 * S);
    animGroup.add(badgePlate);
    mountSurfaceDecal('stove_badge_decal', badgePlate, matBadgeDecal, [0.102 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 });

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.18, 0], [L.rKnob * 1.18, 0.008 * S],
        [L.rKnob * 0.96, 0.012 * S], [L.rKnob * 0.88, 0.032 * S], [0, 0.034 * S]
    ], 12);
    const knobOffsets = [-0.36, -0.22, 0.22, 0.36];
    for (const [idx, frac] of knobOffsets.entries()) {
        const kx = frac * L.stoveW;
        const ky = L.controlBaseY + L.controlH * 0.5;
        const kz = L.stoveD * 0.5 + 0.010 * S;
        const knob = makeMesh(`stove_knob_${idx + 1}`, knobGeo, matHardware);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(kx, ky, kz);
        const pointer = makeMesh(`stove_knob_ptr_${idx + 1}`, makeRoundedBox(0.008 * S, 0.022 * S, 0.012 * S, 0.002 * S, 1, 2.5), matIron);
        pointer.position.set(kx, ky + 0.006 * S, kz + 0.032 * S);
        animGroup.add(knob, pointer);
    }
    knobGeo.dispose();

    const pilotLed = makeMesh('stove_pilot_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
    pilotLed.position.set(0.095 * S, L.controlBaseY + L.controlH * 0.5, L.stoveD * 0.5 + 0.016 * S);
    animGroup.add(pilotLed);

    // 5. Cooktop Basin, 4 Burners, Cast-Iron Grates & Hero Asymmetric Skillet
    const cooktopDeck = markNamedPart(makeMesh('stove_cooktop_deck', makeRecessedPanel(L.stoveW + 0.014 * S, L.cooktopH, L.stoveD + 0.014 * S, 0.038 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' }), matIron));
    cooktopDeck.position.set(0, L.cooktopBaseY + L.cooktopH * 0.5, 0);
    animGroup.add(cooktopDeck);

    const burnerCoords = [
        { tag: 'fl', x: L.burnerX, z: L.burnerZ, r: L.rBurnerLarge },
        { tag: 'fr', x: -L.burnerX, z: L.burnerZ, r: L.rBurnerSmall },
        { tag: 'bl', x: L.burnerX, z: -L.burnerZ, r: L.rBurnerSmall },
        { tag: 'br', x: -L.burnerX, z: -L.burnerZ, r: L.rBurnerLarge }
    ];
    for (const b of burnerCoords) {
        const baseGeo = makeLatheProfile([[0, 0], [b.r, 0], [b.r * 0.92, 0.014 * S], [b.r * 0.72, 0.022 * S], [0, 0.022 * S]], 14);
        const capGeo = makeLatheProfile([[0, 0], [b.r * 0.84, 0], [b.r * 0.80, 0.010 * S], [0, 0.012 * S]], 14);
        const burnerBase = makeMesh(`stove_burner_${b.tag}`, baseGeo, matHardware);
        burnerBase.position.set(b.x, L.stoveH - 0.010 * S, b.z);
        const burnerCap = makeMesh(`stove_burner_cap_${b.tag}`, capGeo, matIron);
        burnerCap.position.set(b.x, L.stoveH + 0.011 * S, b.z);
        animGroup.add(burnerBase, burnerCap);
        baseGeo.dispose();
        capGeo.dispose();
    }

    const activeRing = makeMesh('stove_burner_flame_ring', new THREE.TorusGeometry(L.rBurnerLarge * 0.84, 0.006 * S, 6, 16), matGlow, false);
    activeRing.rotation.x = Math.PI * 0.5;
    activeRing.position.set(L.burnerX, L.stoveH + 0.008 * S, L.burnerZ);
    animGroup.add(activeRing);

    const grateHalfW = L.stoveW * 0.44;
    const grateDepth = L.stoveD - 0.11 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.stoveW * 0.24);
        const grateFrame = makeMesh(`stove_grate_frame_${tag}`, makeRecessedPanel(grateHalfW, L.grateH, grateDepth, 0.022 * S, L.grateH * 0.76, 0.004 * S, { upAxis: '+y', omitBack: true }), matIron);
        grateFrame.position.set(gx, L.stoveH + L.grateH * 0.5 - 0.004 * S, 0);
        const barCenter = makeMesh(`stove_grate_bar_c_${tag}`, makeRoundedBox(grateHalfW - 0.02 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matIron);
        barCenter.position.set(gx, L.stoveH + L.grateH - 0.008 * S, 0);
        const barLong = makeMesh(`stove_grate_bar_z_${tag}`, makeRoundedBox(0.016 * S, 0.012 * S, grateDepth - 0.02 * S, 0.003 * S, 1, 2.5), matIron);
        barLong.position.set(gx, L.stoveH + L.grateH - 0.008 * S, 0);
        animGroup.add(grateFrame, barCenter, barLong);
    }

    // Asymmetric Hero Accent: Copper Saucepan with Walnut Handle on Front-Left Burner
    const panX = L.burnerX;
    const panZ = L.burnerZ;
    const panY = L.stoveH + L.grateH - 0.004 * S;
    const panGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.016 * S], [0.112 * S, 0.072 * S],
        [0.100 * S, 0.072 * S], [0.094 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const panMesh = markNamedPart(makeMesh('stove_copper_pan', panGeo, matAccent));
    panMesh.position.set(panX, panY, panZ);
    const lidGeo = makeLatheProfile([[0, 0], [0.108 * S, 0], [0.096 * S, 0.018 * S], [0.022 * S, 0.026 * S], [0, 0.028 * S]], 16);
    const panLid = makeMesh('stove_pan_lid', lidGeo, matHardware);
    panLid.position.set(panX, panY + 0.068 * S, panZ);
    const lidKnob = makeMesh('stove_pan_lid_knob', makeRoundedBox(0.036 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWood);
    lidKnob.position.set(panX, panY + 0.100 * S, panZ);
    animGroup.add(panMesh, panLid, lidKnob);
    makeStrutBetween('stove_pan_handle', [panX + 0.098 * S, panY + 0.056 * S, panZ + 0.030 * S], [panX + 0.215 * S, panY + 0.088 * S, panZ + 0.095 * S], [0.011 * S, 0.014 * S], matWood, { parent: animGroup, embed: 0.012 * S });
    panGeo.dispose();
    lidGeo.dispose();

    // 6. Articulated Bottom-Hinged Oven Door (oven_door_pivot -> oven_door_offset)
    const ovenDoorPivot = markNamedPart(mountPivotAtLocal('oven_door_pivot', animGroup, [0, L.ovenDoorHingeY, L.stoveD * 0.5 - 0.008 * S], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 88] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(ovenDoorPivot, 'oven_door_offset', { rot: [openAmount * (72 * Math.PI / 180), 0, 0] });

    const doorW = L.stoveW - 0.036 * S;
    const doorH = L.ovenH - 0.020 * S;
    const frameStileW = 0.075 * S;
    const frameTopH = 0.078 * S;
    const frameBotH = 0.066 * S;
    const winW = doorW - frameStileW * 2;
    const winH = doorH - frameTopH - frameBotH;
    const doorCenterY = doorH * 0.5 + 0.008 * S;
    const doorZ = L.doorThick * 0.5 + 0.004 * S;

    const doorTop = markNamedPart(makeMesh('oven_door_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameTopH, L.doorThick, 0.009 * S, 2, L.smooth)), matEnamel));
    doorTop.position.set(0, doorCenterY + doorH * 0.5 - frameTopH * 0.5, doorZ);
    const doorBot = makeMesh('oven_door_bot_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameBotH, L.doorThick, 0.009 * S, 2, L.smooth)), matEnamel);
    doorBot.position.set(0, doorCenterY - doorH * 0.5 + frameBotH * 0.5, doorZ);
    const doorStileL = makeMesh('oven_door_stile_l', bakeConvexEdgeHighlight(makeRoundedBox(frameStileW, winH + 0.012 * S, L.doorThick, 0.008 * S, 2, L.smooth)), matEnamel);
    doorStileL.position.set(doorW * 0.5 - frameStileW * 0.5, doorCenterY - (frameTopH - frameBotH) * 0.5, doorZ);
    const doorStileR = makeMesh('oven_door_stile_r', bakeConvexEdgeHighlight(makeRoundedBox(frameStileW, winH + 0.012 * S, L.doorThick, 0.008 * S, 2, L.smooth)), matEnamel);
    doorStileR.position.set(-doorW * 0.5 + frameStileW * 0.5, doorCenterY - (frameTopH - frameBotH) * 0.5, doorZ);

    const windowTrim = makeMesh('oven_door_win_trim', makeRecessedPanel(winW + 0.022 * S, winH + 0.022 * S, L.doorThick + 0.008 * S, 0.014 * S, L.doorThick * 0.72, 0.004 * S, { upAxis: '+z', omitBack: true }), matIron);
    windowTrim.position.set(0, doorCenterY - (frameTopH - frameBotH) * 0.5, doorZ);
    const windowGlass = markNamedPart(makeMesh('oven_door_glass', makeRoundedBox(winW - 0.006 * S, winH - 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false));
    windowGlass.position.set(0, doorCenterY - (frameTopH - frameBotH) * 0.5, doorZ);

    const handleY = doorCenterY + doorH * 0.5 - frameTopH * 0.48;
    const handleSpan = doorW * 0.72;
    makeStrutBetween('oven_handle_bar', [-handleSpan * 0.5, handleY, doorZ + 0.052 * S], [handleSpan * 0.5, handleY, doorZ + 0.052 * S], 0.012 * S, matHardware, { parent: doorOff, embed: 0.006 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (handleSpan * 0.44);
        makeStrutBetween(`oven_handle_post_${tag}`, [hx, handleY, doorZ + 0.006 * S], [hx, handleY, doorZ + 0.052 * S], 0.011 * S, matHardware, { parent: doorOff, embed: 0.008 * S });
        const hingeKnuckle = makeMesh(`oven_hinge_knuckle_${tag}`, makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5), matIron);
        hingeKnuckle.position.set(sgn * (doorW * 0.36), 0.008 * S, 0.002 * S);
        doorOff.add(hingeKnuckle);
    }
    doorOff.add(doorTop, doorBot, doorStileL, doorStileR, windowTrim, windowGlass);

    // 7. Sliding Lower Warming Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_warmer_pivot', animGroup, [0, L.drawerBaseY + L.drawerH * 0.5, L.stoveD * 0.5 - 0.014 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.5
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_warmer_offset', { pos: [0, 0, openAmount * 0.5 * L.drawerStroke] });

    const drawerW = L.stoveW - 0.095 * S;
    const drawerBox = markNamedPart(makeMesh('warmer_drawer_box', makeRecessedPanel(drawerW, L.drawerH - 0.020 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matIron));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('warmer_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW - 0.036 * S, L.drawerH - 0.010 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matEnamel);
    drawerFront.position.set(0, 0, 0.012 * S);
    const drawerPull = makeMesh('warmer_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.stoveW * 0.38, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matHardware);
    drawerPull.position.set(0, 0.006 * S, 0.032 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 8. Optional Backsplash Control Hood (Structure Knob)
    if (hasBacksplash) {
        const bsZ = -L.stoveD * 0.5 + L.backsplashD * 0.5 + 0.004 * S;
        const bsY = L.stoveH + L.backsplashH * 0.5 - 0.006 * S;
        const backsplash = markNamedPart(makeMesh('stove_backsplash', makeRoundedBox(L.stoveW + 0.010 * S, L.backsplashH, L.backsplashD, 0.014 * S, 2, L.smooth), matEnamel));
        backsplash.position.set(0, bsY, bsZ);
        const bsCap = makeMesh('stove_backsplash_cap', makeRoundedBox(L.stoveW + 0.022 * S, 0.024 * S, L.backsplashD + 0.016 * S, 0.008 * S, 2, L.smooth), matHardware);
        bsCap.position.set(0, L.stoveH + L.backsplashH - 0.006 * S, bsZ);
        const clockBezel = makeMesh('stove_clock_bezel', makeRoundedBox(0.24 * S, 0.115 * S, 0.018 * S, 0.006 * S, 1, 2.5), matIron);
        clockBezel.position.set(0, bsY + 0.012 * S, bsZ + L.backsplashD * 0.5 + 0.004 * S);
        animGroup.add(backsplash, bsCap, clockBezel);
        mountSurfaceDecal('stove_clock_decal', clockBezel, matClockDecal, [0.215 * S, 0.095 * S], { face: '+z', surfaceOffset: 0.0045 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vent = makeMesh(`stove_bs_vent_${tag}`, makeRecessedPanel(L.stoveW * 0.24, 0.056 * S, 0.014 * S, 0.010 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }), matIron);
            vent.position.set(sgn * (L.stoveW * 0.31), bsY + 0.012 * S, bsZ + L.backsplashD * 0.5 + 0.002 * S);
            animGroup.add(vent);
        }
    }

    // 9. Rear Service Panel, Exhaust Louvers & Gas Manifold (Back-3/4 Polish)
    const rearPlate = markNamedPart(makeMesh('stove_rear_service_plate', makeRecessedPanel(L.stoveW - 0.12 * S, L.ovenH + L.controlH * 0.6, 0.018 * S, 0.026 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' }), matIron));
    rearPlate.position.set(0, L.ovenBaseY + L.ovenH * 0.55, -L.stoveD * 0.5 - 0.002 * S);
    animGroup.add(rearPlate);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`stove_rear_louver_${i + 1}`, makeRoundedBox(L.stoveW * 0.46, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matHardware);
        louver.position.set(0, L.controlBaseY + 0.02 * S + i * 0.028 * S, -L.stoveD * 0.5 - 0.010 * S);
        animGroup.add(louver);
    }

    const gasBlock = makeMesh('stove_rear_gas_manifold', makeRoundedBox(0.085 * S, 0.075 * S, 0.042 * S, 0.008 * S, 1, 2.5), matHardware);
    gasBlock.position.set(-L.stoveW * 0.28, L.drawerBaseY + 0.08 * S, -L.stoveD * 0.5 - 0.016 * S);
    animGroup.add(gasBlock);
    makeStrutBetween('stove_rear_gas_pipe', [-L.stoveW * 0.28, L.drawerBaseY + 0.07 * S, -L.stoveD * 0.5 - 0.024 * S], [-L.stoveW * 0.34, L.legH + 0.018 * S, -L.stoveD * 0.5 - 0.024 * S], 0.012 * S, matAccent, { parent: animGroup, embed: 0.010 * S });

    // 10. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.stoveH + L.grateH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, rackLevels[0] + 0.03 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-L.burnerX, L.stoveH + L.grateH, L.burnerZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.burnerX, L.stoveH + L.grateH, -L.burnerZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_stove_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOff, { name: 'col_oven_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}