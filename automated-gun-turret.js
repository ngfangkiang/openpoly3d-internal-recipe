// Asset: automated_gun_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Hierarchy: anim_root -> turret_yaw_pivot [Y] -> barrel_pitch_pivot [X] -> recoil_pivot [Z slide] -> rotor_pivot [Z spin]

export const meta = {
    id: 'automated_gun_turret',
    name: 'Automated Gun Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'defense_turret', 'night_beacon'],
    sceneTags: ['turret', 'defense', 'gun', 'automated', 'sentry', 'tower_defense', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasArmorAndRadar: { type: 'boolean', group: 'structure', default: true },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Tactical Sentry', values: { colorway: 'tactical_olive', accentColor: '', barrelCount: 4, hasArmorAndRadar: true, pedestalHeight: 1.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Twin Autocannon', values: { colorway: 'arctic_slate', accentColor: '', barrelCount: 2, hasArmorAndRadar: false, pedestalHeight: 0.85, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hex Gatling', values: { colorway: 'hazard_amber', accentColor: '', barrelCount: 6, hasArmorAndRadar: true, pedestalHeight: 1.45, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Perimeter Watch', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', barrelCount: 4, hasArmorAndRadar: true, pedestalHeight: 1.30, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Twin Turret', values: { colorway: 'arctic_slate', accentColor: '#FF3B6B', barrelCount: 2, hasArmorAndRadar: false, pedestalHeight: 1.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['missile_battery_turret', 'plasma_tesla_tower', 'armored_radar_bunker', 'heavy_ammo_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_slate', 'hazard_amber'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 2, 6, 4);
    const hasArmorAndRadar = options.hasArmorAndRadar !== undefined ? Boolean(options.hasArmorAndRadar) : true;
    const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.45, 1.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasArmorAndRadar, pedestalHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#4C5E46', trim: '#2E343B', concrete: '#5A6068', steel: '#B4C0CC', brass: '#D4A24C', glow: '#00E5FF' },
        arctic_slate: { armor: '#7E8E9E', trim: '#2A3038', concrete: '#646C76', steel: '#CFD8E2', brass: '#C9A258', glow: '#38BDF8' },
        hazard_amber: { armor: '#C9822B', trim: '#2A2D34', concrete: '#52565E', steel: '#B8C4D0', brass: '#E0B454', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.04 * S,
        plinthH: 0.20 * S,
        rCollar: 0.82 * S,
        collarH: 0.10 * S,
        shaftW: 0.94 * S,
        shaftD: 0.94 * S,
        shaftH: pedestalHeight * S,
        shaftBotY: 0.28 * S,
        shaftTopY: (0.28 + pedestalHeight) * S,
        slewBaseH: 0.14 * S,
        rSlew: 0.48 * S,
        yawPivotY: (0.28 + pedestalHeight + 0.12) * S,
        deckH: 0.14 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.04 * S,
        cradleInnerHalfW: 0.29 * S,
        cheekThick: 0.10 * S,
        receiverW: 0.46 * S,
        receiverH: 0.30 * S,
        receiverD: 0.56 * S,
        receiverFrontZ: 0.28 * S,
        recoilStroke: 0.12 * S,
        barrelLen: 0.96 * S,
        rCluster: (barrelCount === 2 ? 0.075 : barrelCount === 4 ? 0.088 : 0.102) * S,
        rBarrel: (barrelCount === 2 ? 0.044 : barrelCount === 4 ? 0.036 : 0.031) * S,
        rDrum: 0.19 * S,
        rDish: 0.24 * S,
        rOptic: 0.072 * S
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.18, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarrel = makeMat('mat_turret_barrel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.35);
            setNightEmissive(matByName.mat_turret_glow, g, 1.65);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = Math.PI / 8 + i * (Math.PI / 4);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // ---- 1. Static Armored Base & Pedestal (strictly below L.yawPivotY) ----
    const baseGroupMeshes = [];
    const plinthGeo = makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.025 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 });
    const plinth = markNamedPart(makeMesh('turret_plinth_base', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseGroupMeshes.push(plinth);
    plinthGeo.dispose();

    const collarGeo = makeBeveledExtrude(makeOctagonPts(L.rCollar), L.collarH, 0.018 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const collar = markNamedPart(makeMesh('turret_plinth_collar', collarGeo, matTrim));
    collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(collar);
    baseGroupMeshes.push(collar);
    collarGeo.dispose();

    const anchorGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + i * Math.PI * 0.5;
        const anchor = makeMesh(`turret_anchor_${i + 1}`, anchorGeo, matBrass);
        anchor.position.set(Math.cos(a) * L.rPlinth * 0.78, L.plinthH + 0.02 * S, Math.sin(a) * L.rPlinth * 0.78);
        anchor.rotation.y = a;
        animGroup.add(anchor);
    }
    anchorGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.45, 0.84));
    const shaft = markNamedPart(makeMesh('turret_pedestal_shaft', shaftGeo, matArmor));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);
    baseGroupMeshes.push(shaft);
    shaftGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + i * Math.PI * 0.5;
        const c = Math.cos(a), sn = Math.sin(a);
        const buttress = makeStrutBetween(
            `turret_buttress_${i + 1}`,
            [c * 0.72 * S, L.plinthH + 0.04 * S, sn * 0.72 * S],
            [c * 0.44 * S, L.shaftBotY + L.shaftH * 0.56, sn * 0.44 * S],
            [0.062 * S, 0.048 * S],
            matTrim,
            { parent: animGroup, embed: 0.03 * S }
        );
        baseGroupMeshes.push(buttress);
    }

    // Recessed front maintenance hatch mounted cleanly on tapered shaft (+Z)
    const hatchGeo = makeRecessedPanel(0.42 * S, 0.46 * S, 0.12 * S, 0.045 * S, 0.055 * S, 0.012 * S);
    const hatch = markNamedPart(makeMesh('turret_front_hatch', hatchGeo, matTrim));
    mountOnBounds(hatch, shaft, '+z', 0.015 * S, [0, -0.04 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        const stripeH = Math.round(h * 0.14);
        for (let sx = -w; sx < w * 2; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 22 - stripeH, stripeH); ctx2d.lineTo(sx - stripeH, stripeH);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - stripeH); ctx2d.lineTo(sx + 22, h - stripeH);
            ctx2d.lineTo(sx + 22 - stripeH, h); ctx2d.lineTo(sx - stripeH, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, stripeH + 22, w - 48, h - stripeH * 2 - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AUTO-04', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('SENTRY UNIT', w * 0.5, h * 0.62, w - 72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('turret_hatch_stencil', hatch, matHatchDecal, [0.31 * S, 0.35 * S], { face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // Rear cooling vent panel & louvers (-Z)
    const ventGeo = makeRecessedPanel(0.46 * S, 0.40 * S, 0.10 * S, 0.04 * S, 0.048 * S, 0.010 * S, { upAxis: '-z' });
    const rearVent = makeMesh('turret_rear_vent_panel', ventGeo, matTrim);
    mountOnBounds(rearVent, shaft, '-z', 0.015 * S, [0, 0.02 * S, 0], animGroup);
    ventGeo.dispose();

    const louverGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.05 * S, 0.006 * S, 1, 2.6);
    for (let lv = 0; lv < 3; lv++) {
        const louver = makeMesh(`turret_rear_louver_${lv + 1}`, louverGeo, matSteel);
        louver.position.set(0, rearVent.position.y - 0.09 * S + lv * 0.09 * S, rearVent.position.z - 0.032 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Asymmetric lower power transformer unit (clamped inside plinth, strictly below yawPivotY)
    const powerBox = markNamedPart(makeMesh('turret_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matTrim));
    powerBox.position.set(-0.64 * S, L.plinthH + 0.16 * S, 0.04 * S);
    animGroup.add(powerBox);
    baseGroupMeshes.push(powerBox);

    const conduitGeo = makeTaperedTube(
        [[-0.58 * S, L.plinthH + 0.32 * S, 0.04 * S], [-0.56 * S, L.plinthH + 0.46 * S, 0.04 * S], [-0.36 * S, L.plinthH + 0.48 * S, 0.04 * S]],
        0.034 * S, 10, 8
    );
    animGroup.add(makeMesh('turret_power_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    const powerLed = makeMesh('turret_power_led', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
    powerLed.position.set(-0.64 * S, L.plinthH + 0.24 * S, 0.215 * S);
    animGroup.add(powerLed);

    // Machined slew ring base
    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.05 * S],
        [L.rSlew * 0.94, 0.07 * S], [L.rSlew * 0.94, L.slewBaseH], [0, L.slewBaseH]
    ], 20);
    const slewBase = markNamedPart(makeMesh('turret_slew_ring_base', slewBaseGeo, matSteel));
    slewBase.position.set(0, L.shaftTopY - 0.02 * S, 0);
    animGroup.add(slewBase);
    baseGroupMeshes.push(slewBase);
    slewBaseGeo.dispose();

    // ---- 2. 360° Yaw Turret Head (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.02, 0], [L.rSlew * 1.02, 0.05 * S],
        [L.rSlew * 0.92, L.deckH], [0, L.deckH]
    ], 20);
    const slewDeck = markNamedPart(makeMesh('turret_slew_deck', deckGeo, matArmor));
    turretYaw.add(slewDeck);
    deckGeo.dispose();

    // Twin U-shaped trunnion cheeks carrying barrel_pitch_pivot cleanly above deck
    const cheekPts = [
        [-0.24 * S, 0.11 * S], [0.26 * S, 0.11 * S],
        [0.20 * S, 0.55 * S], [-0.16 * S, 0.55 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.016 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
        cheek.position.set(sgn * (L.cradleInnerHalfW + L.cheekThick * 0.5), 0, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Rear counterweight / fire-control computer housing
    const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.40 * S, 0.42 * S, 0.05 * S, 2, 2.45, 0.90));
    const counterweight = markNamedPart(makeMesh('turret_rear_counterweight', counterGeo, matArmor));
    counterweight.position.set(0, 0.32 * S, -0.46 * S);
    turretYaw.add(counterweight);
    counterGeo.dispose();

    const finGeo = makeRoundedBox(0.50 * S, 0.028 * S, 0.07 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, 0.22 * S + f * 0.095 * S, -0.68 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.06 * S], [0, 0.06 * S]], 12);
    const beaconBase = makeMesh('turret_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(-0.20 * S, 0.51 * S, -0.46 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.20 * S, 0.58 * S, -0.46 * S);
    turretYaw.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Asymmetric Left (+X) Optical Target-Acquisition Sensor Pod
    makeStrutBetween('turret_sensor_arm', [L.cradleInnerHalfW + 0.04 * S, 0.38 * S, -0.02 * S], [0.54 * S, 0.44 * S, 0.02 * S], 0.042 * S, matSteel, { parent: turretYaw, embed: 0.03 * S });
    const sensorPod = markNamedPart(makeMesh('turret_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.34 * S, 0.04 * S, 2, 2.45)), matArmor));
    sensorPod.position.set(0.56 * S, 0.46 * S, 0.02 * S);
    turretYaw.add(sensorPod);

    const lensRimGeo = makeLatheProfile([[0, 0], [0.096 * S, 0], [0.096 * S, 0.05 * S], [0.082 * S, 0.06 * S], [0, 0.06 * S]], 16);
    lensRimGeo.rotateX(Math.PI * 0.5);
    const lensRim = makeMesh('turret_sensor_lens_rim', lensRimGeo, matBrass);
    lensRim.position.set(0.56 * S, 0.46 * S, 0.175 * S);
    const sensorEye = makeMesh('turret_sensor_optic', new THREE.SphereGeometry(L.rOptic, 12, 10), matGlow, false);
    sensorEye.position.set(0.56 * S, 0.46 * S, 0.21 * S);
    const sensorGlass = makeMesh('turret_sensor_glass', new THREE.SphereGeometry(L.rOptic * 1.12, 12, 10), matGlass, false);
    sensorGlass.position.set(0.56 * S, 0.46 * S, 0.215 * S);
    turretYaw.add(lensRim, sensorEye, sensorGlass);
    lensRimGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_turret_radar_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.10); ctx2d.lineTo(w * 0.5, h * 0.90); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.10, h * 0.5); ctx2d.lineTo(w * 0.90, h * 0.5); ctx2d.stroke();
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.66, h * 0.34, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('turret_sensor_dial', sensorPod, matDialDecal, [0.16 * S, 0.16 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw });

    // Asymmetric Right (-X) Ammunition Drum & Armored Feed Chute
    const drumGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rDrum * 0.88, -0.17 * S], [L.rDrum, -0.14 * S],
        [L.rDrum, 0.14 * S], [L.rDrum * 0.88, 0.17 * S], [0, 0.17 * S]
    ], 18);
    drumGeo.rotateX(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', drumGeo, matTrim));
    ammoDrum.position.set(-0.56 * S, 0.34 * S, -0.04 * S);
    turretYaw.add(ammoDrum);
    drumGeo.dispose();

    const drumCapGeo = makeLatheProfile([[0, 0], [L.rDrum * 0.55, 0], [L.rDrum * 0.55, 0.04 * S], [0, 0.04 * S]], 14);
    drumCapGeo.rotateX(Math.PI * 0.5);
    const drumCap = makeMesh('turret_ammo_endcap_f', drumCapGeo, matBrass);
    drumCap.position.set(-0.56 * S, 0.34 * S, 0.125 * S);
    turretYaw.add(drumCap);
    drumCapGeo.dispose();

    const chuteGeo = makeTaperedTube(
        [[-0.46 * S, 0.42 * S, 0.02 * S], [-0.38 * S, 0.47 * S, 0.04 * S], [-0.24 * S, 0.44 * S, 0.04 * S]],
        0.046 * S, 10, 8, { profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0] }
    );
    turretYaw.add(makeMesh('turret_ammo_chute', chuteGeo, matBrass));
    chuteGeo.dispose();
    makeStrutBetween('turret_ammo_bracket', [-L.cradleInnerHalfW - 0.04 * S, 0.24 * S, -0.04 * S], [-0.46 * S, 0.28 * S, -0.04 * S], 0.036 * S, matSteel, { parent: turretYaw, embed: 0.03 * S });

    // Optional Structure Knob: Flanking Cheek Armor Shields + Rear-Left Radar Dish & Whip Antenna
    if (hasArmorAndRadar) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 0.44 * S, 0.02 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`turret_cheek_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.cradleInnerHalfW + L.cheekThick + 0.025 * S), 0.36 * S, 0.06 * S);
            shield.rotation.z = -sgn * 0.16;
            turretYaw.add(shield);
        }
        shieldGeo.dispose();

        const mast = markNamedPart(makeStrutBetween('turret_radar_mast', [0.20 * S, 0.48 * S, -0.50 * S], [0.20 * S, 0.80 * S, -0.50 * S], 0.036 * S, matSteel, { parent: turretYaw, embed: 0.03 * S }));
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.008 * S], [0.15 * S, 0.036 * S], [L.rDish, 0.092 * S],
            [L.rDish, 0.118 * S], [0.15 * S, 0.062 * S], [0.06 * S, 0.034 * S], [0, 0.026 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const radarDish = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matArmor));
        radarDish.position.set(0.20 * S, 0.82 * S, -0.46 * S);
        radarDish.rotation.set(-0.28, 0.24, 0);
        turretYaw.add(radarDish);
        dishGeo.dispose();

        const feedHorn = makeMesh('turret_radar_horn', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.12 * S], [0.036 * S, 0.14 * S], [0, 0.15 * S]], 10), matBrass);
        feedHorn.rotation.x = Math.PI * 0.5;
        radarDish.add(feedHorn);

        makeStrutBetween('turret_whip_antenna', [0.28 * S, 0.48 * S, -0.58 * S], [0.32 * S, 1.06 * S, -0.62 * S], [0.016 * S, 0.007 * S], matSteel, { parent: turretYaw, embed: 0.025 * S });
        if (mast) mast.castShadow = true;
    }

    // ---- 3. Elevating Gun Cradle (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const axleGeo = makeLatheProfile([[0, -0.40 * S], [0.064 * S, -0.40 * S], [0.064 * S, 0.40 * S], [0, 0.40 * S]], 14);
    axleGeo.rotateZ(-Math.PI * 0.5);
    barrelPitch.add(makeMesh('turret_trunnion_axle', axleGeo, matSteel));
    axleGeo.dispose();

    const receiver = markNamedPart(makeMesh('turret_gun_receiver', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.045 * S, 2, 2.45)), matArmor));
    receiver.position.set(0, 0, 0);
    barrelPitch.add(receiver);

    const shroud = makeMesh('turret_receiver_shroud', makeRoundedBox(L.receiverW * 0.78, 0.08 * S, L.receiverD * 0.86, 0.02 * S, 2, 2.5), matTrim);
    shroud.position.set(0, L.receiverH * 0.5 + 0.025 * S, 0.02 * S);
    barrelPitch.add(shroud);

    const breechPort = makeMesh('turret_breech_port', makeRoundedBox(0.24 * S, 0.14 * S, 0.08 * S, 0.018 * S, 1, 2.5), matTrim);
    breechPort.position.set(0, 0.02 * S, -L.receiverD * 0.5 - 0.02 * S);
    barrelPitch.add(breechPort);

    // ---- 4. Recoiling & Spinning Multi-Barrel Cluster (recoil_pivot -> rotor_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.receiverFrontZ], {
        role: 'gun_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, 0], {
        role: 'barrel_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 90, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([[0, -0.04 * S], [0.052 * S, -0.04 * S], [0.052 * S, L.barrelLen * 0.86], [0, L.barrelLen * 0.86]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('turret_barrel_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rBarrel * 1.18, -0.04 * S], [L.rBarrel * 1.18, 0.16 * S],
        [L.rBarrel, 0.18 * S], [L.rBarrel, L.barrelLen - 0.12 * S],
        [L.rBarrel * 1.32, L.barrelLen - 0.10 * S], [L.rBarrel * 1.32, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < barrelCount; b++) {
        const ang = Math.PI * 0.5 + b * ((Math.PI * 2) / barrelCount);
        const barrel = markNamedPart(makeMesh(`turret_barrel_${b + 1}`, barrelGeo, matBarrel));
        barrel.position.set(Math.cos(ang) * L.rCluster, Math.sin(ang) * L.rCluster, 0);
        rotorPivot.add(barrel);
    }
    barrelGeo.dispose();

    // Multi-barrel clamp discs with lobes aligned directly to barrel angles
    const clampPts = [];
    const clampSteps = barrelCount * 8;
    const rClampOuter = L.rCluster + L.rBarrel * 1.42;
    const rClampInner = L.rCluster * 0.72 + L.rBarrel * 0.65;
    for (let i = 0; i < clampSteps; i++) {
        const a = Math.PI * 0.5 + (i / clampSteps) * Math.PI * 2;
        const lobe = 0.5 + 0.5 * Math.cos(barrelCount * (a - Math.PI * 0.5));
        const rr = rClampInner + (rClampOuter - rClampInner) * Math.pow(lobe, 1.4);
        clampPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    const clampMid = makeMesh('turret_clamp_mid', clampGeo, matBrass);
    clampMid.position.set(0, 0, L.barrelLen * 0.42);
    const clampFront = makeMesh('turret_clamp_front', clampGeo, matTrim);
    clampFront.position.set(0, 0, L.barrelLen * 0.80);
    rotorPivot.add(clampMid, clampFront);
    clampGeo.dispose();

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseGroupMeshes, { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_turret_barrels', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}