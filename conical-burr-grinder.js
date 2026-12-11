// Asset: conical_burr_grinder | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Specialty tabletop conical burr coffee grinder with rotary grind collar, internal steel burr, glass hopper & OLED console.

export const meta = {
    id: 'conical_burr_grinder',
    name: 'Conical Burr Coffee Grinder',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'rotary_dial', 'openable_lid', 'appliance_prop'],
    sceneTags: ['coffee', 'grinder', 'appliance', 'kitchen', 'barista', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_obsidian', options: ['matte_obsidian', 'nordic_cream', 'barista_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hopperHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.48, step: 0.06 },
        hasSingleDoseBellows: { type: 'boolean', group: 'structure', default: false },
        hasDosingCup: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cafe Hero',
            values: { colorway: 'matte_obsidian', accentColor: '', hopperHeight: 0.36, hasSingleDoseBellows: false, hasDosingCup: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Nordic Compact Single-Dose',
            values: { colorway: 'nordic_cream', accentColor: '', hopperHeight: 0.24, hasSingleDoseBellows: true, hasDosingCup: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Copper Tall Cafe Hopper',
            values: { colorway: 'barista_copper', accentColor: '', hopperHeight: 0.48, hasSingleDoseBellows: false, hasDosingCup: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Barista Glow',
            values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', hopperHeight: 0.36, hasSingleDoseBellows: true, hasDosingCup: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Bellows Edition',
            values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', hopperHeight: 0.30, hasSingleDoseBellows: true, hasDosingCup: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['espresso_portafilter_machine', 'gooseneck_pour_over_kettle', 'precision_coffee_scale', 'ceramic_espresso_cup_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_obsidian', 'nordic_cream', 'barista_copper'], 'matte_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hopperHeight = clamp(options.hopperHeight, 0.24, 0.48, 0.36);
    const hasSingleDoseBellows = Boolean(options.hasSingleDoseBellows);
    const hasDosingCup = options.hasDosingCup !== undefined ? Boolean(options.hasDosingCup) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hopperHeight, hasSingleDoseBellows, hasDosingCup, nightMode, scale: S });

    const PALETTES = {
        matte_obsidian: { body: '#2C313A', metal: '#B8C4D0', wood: '#8C5B34', trim: '#1F232A', brass: '#D4A24C', glow: '#FF9E2C' },
        nordic_cream: { body: '#EDE5D8', metal: '#C2CCD6', wood: '#A87648', trim: '#383E48', brass: '#C99846', glow: '#FF9E2C' },
        barista_copper: { body: '#3B2C28', metal: '#C97B4B', wood: '#6E4726', trim: '#252120', brass: '#E2B45C', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.032 * S;
    const baseH = 0.140 * S;
    const baseTopY = footH - 0.010 * S + baseH;
    const towerH = 0.500 * S;
    const towerTopY = baseTopY + towerH;
    const hopperH = hopperHeight * S;
    const collarH = 0.072 * S;
    const hopperBotY = towerTopY + collarH - 0.014 * S;
    const hopperTopY = hopperBotY + hopperH;

    const L = strictLayout({
        S,
        footH,
        baseW: 0.58 * S,
        baseH,
        baseD: 0.74 * S,
        baseTopY,
        towerZ: -0.15 * S,
        towerH,
        towerTopY,
        rTowerBot: 0.185 * S,
        rTowerTop: 0.158 * S,
        collarH,
        rCollar: 0.172 * S,
        hopperBotY,
        hopperH,
        hopperTopY,
        rHopperBot: 0.112 * S,
        rHopperTop: (hasSingleDoseBellows ? 0.156 : 0.192) * S,
        cupZ: 0.178 * S,
        rCup: 0.086 * S,
        cupH: 0.205 * S,
        rBurr: 0.086 * S,
        hasSingleDoseBellows,
        hasDosingCup
    });

    const matBody = makeMat('mat_grinder_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.42
    });
    const matTrim = makeMat('mat_grinder_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_grinder_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCollar = makeMat('mat_grinder_collar', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_grinder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_grinder_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matBeans = makeMat('mat_grinder_beans', 'organic_skin', {
        color: '#4A2B18', roughness: 0.54, metalness: 0.04, microKind: 'cork'
    });
    const matGlass = makeMat('mat_grinder_glass', 'glass_clear', {
        color: '#D8EBF4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_grinder_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDisplay = makeCanvasDecal('mat_grinder_display', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D121A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('18.5g  09.4s', 30, 68, w - 60);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ESPRESSO  •  FINE 14', 30, 108, w - 60);
        for (let i = 0; i < 12; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#2D3746';
            ctx2d.fillRect(30 + i * 37, 126, 28, 16);
        }
    }, {
        width: 512, height: 160, roughness: 0.14, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDialScale = makeCanvasDecal('mat_grinder_dial_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EAECEF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FINE  ◄  40-STEP  ►  COARSE', w * 0.5, h * 0.62, w - 36);
    }, { width: 512, height: 96, roughness: 0.24, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grinder_body) matByName.mat_grinder_body.color.set(p.body);
        if (matByName.mat_grinder_trim) matByName.mat_grinder_trim.color.set(p.trim);
        if (matByName.mat_grinder_metal) matByName.mat_grinder_metal.color.set(p.metal);
        if (matByName.mat_grinder_collar) matByName.mat_grinder_collar.color.set(p.metal);
        if (matByName.mat_grinder_brass) matByName.mat_grinder_brass.color.set(p.brass);
        if (matByName.mat_grinder_wood) matByName.mat_grinder_wood.color.set(p.wood);
        if (matByName.mat_grinder_led) {
            matByName.mat_grinder_led.color.set(g);
            setDayEmissive(matByName.mat_grinder_led, g, 0.32);
            setNightEmissive(matByName.mat_grinder_led, g, 1.55);
        }
        if (matByName.mat_grinder_display) {
            setDayEmissive(matByName.mat_grinder_display, g, 0.28);
            setNightEmissive(matByName.mat_grinder_display, g, 1.35);
        }
    });

    const latheSeg = lodSeg(24, 14);
    const smallSeg = lodSeg(16, 10);
    const sm = roleProfile.smoothness;

    // 1. Base Plinth, Rubber Isolation Feet & Walnut Accent Band
    const basePlinth = markNamedPart(makeMesh('grinder_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 3, 2.6), matBody));
    basePlinth.position.set(0, L.baseTopY - L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseWoodBand = markNamedPart(makeMesh('grinder_base_wood_inlay', makeRoundedBox(L.baseW + 0.014 * S, 0.032 * S, L.baseD + 0.014 * S, 0.036 * S, 2, 2.6), matWood));
    baseWoodBand.position.set(0, L.footH + 0.016 * S, 0);
    animGroup.add(baseWoodBand);

    const footGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.012 * S], [0.054 * S, L.footH], [0, L.footH]], smallSeg);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`grinder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.baseW * 0.37), 0, sz * (L.baseD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Front Recessed Dosing Platform & Optional Dosing Cup
    const trayRecess = markNamedPart(makeMesh('grinder_dosing_tray', makeRecessedPanel(0.32 * S, 0.032 * S, 0.30 * S, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }), matTrim));
    trayRecess.position.set(0, L.baseTopY + 0.005 * S, L.cupZ);
    animGroup.add(trayRecess);

    const padGeo = makeLatheProfile([[0, 0], [0.104 * S, 0], [0.104 * S, 0.008 * S], [0.096 * S, 0.012 * S], [0, 0.012 * S]], latheSeg);
    const alignPad = makeMesh('grinder_cup_pad', padGeo, matMetal);
    alignPad.position.set(0, L.baseTopY + 0.003 * S, L.cupZ);
    animGroup.add(alignPad);
    padGeo.dispose();

    if (L.hasDosingCup) {
        const cupProfile = [
            [0, 0], [L.rCup * 0.86, 0], [L.rCup * 0.94, 0.018 * S], [L.rCup, L.cupH - 0.014 * S],
            [L.rCup * 1.06, L.cupH - 0.004 * S], [L.rCup * 1.02, L.cupH], [L.rCup * 0.90, L.cupH],
            [L.rCup * 0.86, 0.022 * S], [0, 0.022 * S]
        ];
        const cupMesh = markNamedPart(makeMesh('grinder_dosing_cup', makeLatheProfile(cupProfile, latheSeg), matMetal));
        cupMesh.position.set(0, L.baseTopY + 0.012 * S, L.cupZ);
        animGroup.add(cupMesh);

        const cupBand = makeMesh('grinder_cup_grip_band', makeLatheProfile([
            [0, 0], [L.rCup * 1.03, 0], [L.rCup * 1.04, 0.048 * S], [0, 0.048 * S]
        ], latheSeg), matTrim);
        cupBand.position.set(0, L.baseTopY + 0.072 * S, L.cupZ);
        animGroup.add(cupBand);

        const groundsGeo = makeSmoothBlob(L.rCup * 0.82, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.5, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 17 });
        const groundsMesh = makeMesh('grinder_coffee_grounds', groundsGeo, matBeans);
        groundsMesh.position.set(0, L.baseTopY + 0.012 * S + L.cupH * 0.62, L.cupZ);
        animGroup.add(groundsMesh);
    }

    // 3. Front Barista OLED Console & Display Decal
    const consoleBezel = markNamedPart(makeMesh('grinder_console_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6), matTrim));
    mountOnBounds(consoleBezel, basePlinth, '+z', 0.012 * S, [0, 0.010 * S, 0], animGroup);
    mountSurfaceDecal('grinder_display_face', consoleBezel, matDisplay, [0.275 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Motor Tower Column, Structural Ribs, Side Start Button & Rear Vents
    const towerProfile = [
        [0, 0], [L.rTowerBot * 1.04, 0], [L.rTowerBot * 1.04, 0.032 * S],
        [L.rTowerBot, 0.048 * S], [L.rTowerTop * 1.03, L.towerH - 0.045 * S],
        [L.rTowerTop, L.towerH], [0, L.towerH]
    ];
    const towerMesh = markNamedPart(makeMesh('grinder_motor_tower', makeLatheProfile(towerProfile, latheSeg), matBody));
    towerMesh.position.set(0, L.baseTopY - 0.018 * S, L.towerZ);
    animGroup.add(towerMesh);

    const towerBaseRing = makeMesh('grinder_tower_brass_ring', makeLatheProfile([
        [0, 0], [L.rTowerBot * 1.07, 0], [L.rTowerBot * 1.07, 0.022 * S], [L.rTowerBot * 1.02, 0.030 * S], [0, 0.030 * S]
    ], latheSeg), matBrass);
    towerBaseRing.position.set(0, L.baseTopY - 0.004 * S, L.towerZ);
    animGroup.add(towerBaseRing);

    for (const sx of [-1, 1]) {
        const rib = makeMesh(`grinder_side_rib_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.towerH * 0.72, 0.056 * S, 0.010 * S, 2, sm), matMetal);
        rib.position.set(sx * (L.rTowerBot * 0.92), L.baseTopY + L.towerH * 0.48, L.towerZ);
        animGroup.add(rib);
    }

    // Asymmetric Right-Side Pulse / Start Button Assembly (+X)
    const btnX = L.rTowerBot * 0.96;
    const btnY = L.baseTopY + L.towerH * 0.34;
    const btnHousing = markNamedPart(makeMesh('grinder_start_btn_housing', makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.054 * S, 0.026 * S], [0.046 * S, 0.034 * S], [0, 0.034 * S]
    ], smallSeg), matMetal));
    btnHousing.rotation.z = -Math.PI * 0.5;
    btnHousing.position.set(btnX - 0.014 * S, btnY, L.towerZ + 0.025 * S);
    animGroup.add(btnHousing);

    const btnLedRing = makeMesh('grinder_start_led_ring', new THREE.TorusGeometry(0.040 * S, 0.006 * S, 8, 20), matLed, false);
    btnLedRing.rotation.y = Math.PI * 0.5;
    btnLedRing.position.set(btnX + 0.020 * S, btnY, L.towerZ + 0.025 * S);
    animGroup.add(btnLedRing);

    const btnCap = makeMesh('grinder_start_btn_cap', makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.032 * S, 0.016 * S], [0.026 * S, 0.020 * S], [0, 0.020 * S]
    ], smallSeg), matBrass);
    btnCap.rotation.z = -Math.PI * 0.5;
    btnCap.position.set(btnX + 0.016 * S, btnY, L.towerZ + 0.025 * S);
    animGroup.add(btnCap);

    // Rear Cooling Vent Panel, Power Switch & Cord Grommet (Back 3/4 Polish)
    const rearVent = markNamedPart(makeMesh('grinder_rear_vent', makeRecessedPanel(0.18 * S, 0.22 * S, 0.042 * S, 0.020 * S, 0.020 * S, 0.006 * S), matTrim));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.baseTopY + L.towerH * 0.54, L.towerZ - L.rTowerTop - 0.002 * S);
    animGroup.add(rearVent);

    const cordBoot = makeMesh('grinder_rear_cord_boot', makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.026 * S, 0.028 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]
    ], smallSeg), matTrim);
    cordBoot.rotation.x = -Math.PI * 0.5;
    cordBoot.position.set(-0.11 * S, L.baseTopY - L.baseH * 0.44, -L.baseD * 0.5 + 0.012 * S);
    animGroup.add(cordBoot);

    const powerSwitchBezel = makeMesh('grinder_rear_power_switch', makeRoundedBox(0.068 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, sm), matTrim);
    powerSwitchBezel.position.set(0.11 * S, L.baseTopY - L.baseH * 0.42, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(powerSwitchBezel);

    // 5. Angled Front Grind Chute, Magnetic Knocker & Under-Chute Barista Light
    const chuteHousing = markNamedPart(makeMesh('grinder_chute_housing', makeRoundedBox(0.125 * S, 0.135 * S, 0.25 * S, 0.026 * S, 2, 2.5), matBody));
    chuteHousing.position.set(0, L.towerTopY - 0.105 * S, L.towerZ + 0.175 * S);
    chuteHousing.rotation.x = 0.24;
    animGroup.add(chuteHousing);

    const spoutProfile = [
        [0, 0], [0.054 * S, 0], [0.050 * S, 0.088 * S], [0.042 * S, 0.096 * S],
        [0.034 * S, 0.096 * S], [0.034 * S, 0.020 * S], [0, 0.020 * S]
    ];
    const spoutTip = markNamedPart(makeMesh('grinder_chute_spout', makeLatheProfile(spoutProfile, smallSeg), matMetal));
    spoutTip.position.set(0, L.baseTopY + 0.278 * S, L.cupZ);
    spoutTip.rotation.x = Math.PI;
    animGroup.add(spoutTip);

    const knockerRing = makeMesh('grinder_chute_brass_ring', makeLatheProfile([
        [0, 0], [0.060 * S, 0], [0.060 * S, 0.018 * S], [0, 0.018 * S]
    ], smallSeg), matBrass);
    knockerRing.position.set(0, L.baseTopY + 0.290 * S, L.cupZ);
    animGroup.add(knockerRing);

    const chuteLight = makeMesh('grinder_chute_worklight', makeRoundedBox(0.072 * S, 0.014 * S, 0.028 * S, 0.005 * S, 2, sm), matLed, false);
    chuteLight.position.set(0, L.baseTopY + 0.305 * S, L.cupZ - 0.078 * S);
    animGroup.add(chuteLight);

    const dialScalePlate = makeMesh('grinder_dial_scale_plate', makeRoundedBox(0.175 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, sm), matTrim);
    dialScalePlate.position.set(0, L.towerTopY - 0.024 * S, L.towerZ + L.rTowerTop + 0.002 * S);
    animGroup.add(dialScalePlate);
    mountSurfaceDecal('grinder_dial_scale_decal', dialScalePlate, matDialScale, [0.155 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const pointerFin = makeMesh('grinder_dial_pointer', bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.014 * S, 0.032 * S, 4))), matBrass);
    pointerFin.position.set(0, L.towerTopY + 0.002 * S, L.towerZ + L.rCollar + 0.006 * S);
    animGroup.add(pointerFin);

    // 6. Rotary Grind-Setting Collar (ring_1_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.towerTopY, L.towerZ], {
        role: 'grinder_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const collarGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rCollar, -0.014 * S], [L.rCollar * 1.03, 0.006 * S],
        [L.rCollar * 1.03, L.collarH - 0.012 * S], [L.rCollar * 0.94, L.collarH], [0, L.collarH]
    ], latheSeg);
    ringPivot.add(makeMesh('grinder_setting_collar', collarGeo, matCollar));

    const knurlGeo = makeRoundedBox(0.016 * S, L.collarH * 0.72, 0.022 * S, 0.005 * S, 2, sm);
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const lug = makeMesh(`grinder_collar_knurl_${i}`, knurlGeo, matBrass);
        lug.position.set(Math.sin(ang) * (L.rCollar * 1.01), L.collarH * 0.44, Math.cos(ang) * (L.rCollar * 1.01));
        lug.rotation.y = ang;
        ringPivot.add(lug);
    }
    knurlGeo.dispose();

    // 7. Internal Conical Steel Burr (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hopperBotY + 0.010 * S, L.towerZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const burrCone = makeMesh('grinder_conical_burr_core', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBurr, 0], [L.rBurr * 0.78, 0.042 * S], [L.rBurr * 0.36, 0.078 * S], [0, 0.090 * S]
    ], 12))), matMetal);
    corePivot.add(burrCone);

    const fluteGeo = makeRoundedBox(0.012 * S, 0.072 * S, 0.018 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const flute = makeMesh(`grinder_burr_flute_${i}`, fluteGeo, matBrass);
        flute.position.set(Math.sin(ang) * (L.rBurr * 0.56), 0.042 * S, Math.cos(ang) * (L.rBurr * 0.56));
        flute.rotation.set(0.32, ang, 0);
        corePivot.add(flute);
    }
    fluteGeo.dispose();

    // 8. Clear Glass Bean Hopper, Roasted Bean Mound & Optional Single-Dose Bellows
    const hopWall = 0.012 * S;
    const hopperProfile = [
        [0, 0], [L.rHopperBot, 0], [L.rHopperBot * 1.04, 0.036 * S],
        [L.rHopperTop, L.hopperH - 0.018 * S], [L.rHopperTop * 1.03, L.hopperH],
        [L.rHopperTop - hopWall, L.hopperH], [L.rHopperBot - hopWall, 0.036 * S],
        [L.rHopperBot * 0.78, 0.016 * S], [0, 0.016 * S]
    ];
    const hopperMesh = markNamedPart(makeMesh('grinder_bean_hopper', makeLatheProfile(hopperProfile, latheSeg), matGlass, false));
    hopperMesh.position.set(0, L.hopperBotY, L.towerZ);
    animGroup.add(hopperMesh);

    const hopperNeckRing = makeMesh('grinder_hopper_neck_ring', makeLatheProfile([
        [0, 0], [L.rHopperBot * 1.12, 0], [L.rHopperBot * 1.12, 0.026 * S], [0, 0.026 * S]
    ], latheSeg), matTrim);
    hopperNeckRing.position.set(0, L.hopperBotY - 0.004 * S, L.towerZ);
    animGroup.add(hopperNeckRing);

    // Opaque Roasted Coffee Beans Inside Hopper
    const beanMoundY = L.hopperBotY + L.hopperH * 0.34;
    const rMound = (L.rHopperBot + L.rHopperTop) * 0.42;
    const beanMound = makeMesh('grinder_bean_mound', makeSmoothBlob(rMound, {
        wSeg: 16, hSeg: 12, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 42
    }), matBeans);
    beanMound.position.set(0, beanMoundY, L.towerZ);
    animGroup.add(beanMound);

    const beanGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.72, scaleY: 0.52, scaleZ: 1.12, seed: 9 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.3;
        const rad = rMound * (0.36 + (i % 2) * 0.24);
        const bean = makeMesh(`grinder_coffee_bean_${i}`, beanGeo, matBeans);
        bean.position.set(Math.sin(ang) * rad, beanMoundY + rMound * 0.36 + (rand() - 0.5) * 0.012 * S, L.towerZ + Math.cos(ang) * rad);
        bean.rotation.set((rand() - 0.5) * 0.6, ang + (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.5);
        animGroup.add(bean);
    }
    beanGeo.dispose();

    if (L.hasSingleDoseBellows) {
        const bellowsCount = 3;
        const bellowsStepH = (L.hopperH * 0.62) / bellowsCount;
        for (let i = 0; i < bellowsCount; i++) {
            const frac = (i + 0.5) / bellowsCount;
            const rMid = L.rHopperBot + (L.rHopperTop - L.rHopperBot) * (0.28 + frac * 0.62);
            const pleatGeo = makeLatheProfile([
                [0, 0], [rMid * 0.96, 0], [rMid * 1.12, bellowsStepH * 0.5], [rMid * 0.96, bellowsStepH], [0, bellowsStepH]
            ], latheSeg);
            const pleat = makeMesh(`grinder_bellows_ring_${i}`, pleatGeo, matTrim);
            pleat.position.set(0, L.hopperBotY + L.hopperH * 0.28 + i * bellowsStepH, L.towerZ);
            animGroup.add(pleat);
        }
    }

    // 9. Hinged Hopper Lid Assembly (lid_pivot — Zeroed Rest Pose)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hopperTopY, L.towerZ - L.rHopperTop + 0.012 * S], {
        role: 'hopper_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const lidMat = L.hasSingleDoseBellows ? matMetal : matWood;
    const lidCapGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rHopperTop * 0.88, -0.014 * S], [L.rHopperTop * 0.90, 0],
        [L.rHopperTop * 1.05, 0], [L.rHopperTop * 1.05, 0.024 * S], [L.rHopperTop * 0.96, 0.036 * S], [0, 0.036 * S]
    ], latheSeg);
    const lidCap = markNamedPart(makeMesh('grinder_hopper_lid', lidCapGeo, lidMat));
    lidCap.position.set(0, 0, L.rHopperTop - 0.012 * S);
    lidOffset.add(lidCap);

    const lidKnobGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.020 * S, 0.018 * S], [0.044 * S, 0.028 * S],
        [0.044 * S, 0.046 * S], [0.034 * S, 0.054 * S], [0, 0.054 * S]
    ], smallSeg);
    const lidKnob = makeMesh('grinder_lid_knob', lidKnobGeo, matBrass);
    lidKnob.position.set(0, 0.034 * S, L.rHopperTop - 0.012 * S);
    lidOffset.add(lidKnob);

    // 10. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.hopperTopY + 0.16 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cup_slot', animGroup, [0, L.baseTopY + 0.015 * S, L.cupZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([basePlinth, consoleBezel, trayRecess], { name: 'col_grinder_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([towerMesh, hopperMesh, lidCap], { name: 'col_grinder_tower', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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