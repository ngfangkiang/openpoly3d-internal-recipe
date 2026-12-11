// Asset: tactical_searchlight | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical Searchlight: Heavy 4-outrigger armored pedestal, 360° slew-gear yoke, hydraulic pitch piston & Fresnel searchlight drum.
// Rig: rotary_mechanism (turret_yaw_pivot [Y] -> barrel_pitch_pivot [X] -> core_pivot) + telescoping elevation piston.

export const meta = {
    id: 'tactical_searchlight',
    name: 'Tactical Searchlight',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'night_illumination'],
    sceneTags: ['tactical', 'searchlight', 'military', 'turret', 'spotlight', 'defense', 'emplacement', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'urban_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        hasArmoredHood: { type: 'boolean', group: 'structure', default: true },
        hasPowerPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Drab Field Unit',
            values: { colorway: 'olive_drab', accentColor: '', mastHeight: 1.05, hasArmoredHood: true, hasPowerPack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Beacon',
            values: { colorway: 'urban_stealth', accentColor: '', mastHeight: 0.85, hasArmoredHood: false, hasPowerPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Desert Heavy Tower',
            values: { colorway: 'desert_tan', accentColor: '', mastHeight: 1.30, hasArmoredHood: true, hasPowerPack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Searchlight',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', mastHeight: 1.10, hasArmoredHood: true, hasPowerPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Bezel Patrol Rig',
            values: { colorway: 'urban_stealth', accentColor: '#FF9E2C', mastHeight: 1.00, hasArmoredHood: false, hasPowerPack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_radar_dish', 'armored_field_generator', 'automated_sentry_turret', 'military_barricade_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'urban_stealth'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 0.85, 1.30, 1.05);
    const hasArmoredHood = options.hasArmoredHood !== undefined ? Boolean(options.hasArmoredHood) : true;
    const hasPowerPack = options.hasPowerPack !== undefined ? Boolean(options.hasPowerPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasArmoredHood, hasPowerPack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4B5942', frame: '#2E343B', metal: '#B4BFC8', trim: '#D4A24C', rubber: '#22262B', glow: '#FFF2CC', beacon: '#FF9E2C' },
        desert_tan: { armor: '#B59B72', frame: '#3C3832', metal: '#C6BEB0', trim: '#C98A3A', rubber: '#262421', glow: '#FFF4D4', beacon: '#FF7B2C' },
        urban_stealth: { armor: '#434B56', frame: '#242930', metal: '#A8B6C4', trim: '#5282A8', rubber: '#1C2026', glow: '#DDF6FF', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const plinthH = 0.16 * S;
    const pedH = (0.58 * mastHeight) * S;
    const slewY = plinthH + pedH;
    const trunnionLocalY = 0.48 * S;
    const rDrum = 0.34 * S;
    const drumLen = 0.56 * S;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        plinthW: 0.86 * S,
        plinthH,
        plinthD: 0.86 * S,
        outriggerSpan: 0.72 * S,
        rFoot: 0.13 * S,
        footH: 0.055 * S,
        pedH,
        rPedestal: 0.24 * S,
        slewY,
        rSlew: 0.30 * S,
        yokeHalfW: 0.43 * S,
        yokeArmW: 0.095 * S,
        trunnionLocalY,
        rDrum,
        rLens: 0.295 * S,
        drumLen,
        drumFrontZ: drumLen * 0.48,
        drumRearZ: -drumLen * 0.52,
        rCore: 0.085 * S,
        mastHeight,
        hasArmoredHood: hasArmoredHood ? 1 : 0,
        hasPowerPack: hasPowerPack ? 1 : 0
    });

    const matArmor = makeMat('mat_sl_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.34, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_sl_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matMachined = makeMat('mat_sl_machined', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_sl_slew_gear', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_sl_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_sl_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLensGlass = makeMat('mat_sl_lens_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matReflector = makeMat('mat_sl_reflector', 'metal_hardware', {
        color: '#DCE8F2', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_z'
    });
    const matCoreGlow = makeMat('mat_sl_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sl_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_sl_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2329';
        ctx2d.fillRect(10, 12, w - 20, h - 24);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 16, w - 28, h - 32);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SL-09 TAC', w * 0.5, h * 0.42, w - 56);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('24KW XENON', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });

    const matHudScreen = makeCanvasDecal('mat_sl_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#244A5A';
        ctx2d.lineWidth = 4;
        for (let i = 1; i < 4; i++) {
            ctx2d.beginPath(); ctx2d.moveTo(0, (h * i) / 4); ctx2d.lineTo(w, (h * i) / 4); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo((w * i) / 4, 0); ctx2d.lineTo((w * i) / 4, h); ctx2d.stroke();
        }
        ctx2d.strokeStyle = beaconHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.46, w * 0.28, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.12); ctx2d.lineTo(w * 0.5, h * 0.80); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.16, h * 0.46); ctx2d.lineTo(w * 0.84, h * 0.46); ctx2d.stroke();
        ctx2d.fillStyle = '#D8F6FF';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AZ 000  EL +08', w * 0.5, h * 0.89, w - 28);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.06,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearDial = makeCanvasDecal('mat_sl_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2329';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#E8B84B';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.52, h * 0.20); ctx2d.lineTo(w * 0.36, h * 0.52); ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.44, h * 0.78); ctx2d.lineTo(w * 0.64, h * 0.44); ctx2d.lineTo(w * 0.50, h * 0.44);
        ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLT', w * 0.5, h * 0.87, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_sl_armor) matByName.mat_sl_armor.color.set(p.armor);
        if (matByName.mat_sl_frame) matByName.mat_sl_frame.color.set(p.frame);
        if (matByName.mat_sl_machined) matByName.mat_sl_machined.color.set(p.metal);
        if (matByName.mat_sl_slew_gear) matByName.mat_sl_slew_gear.color.set(p.metal);
        if (matByName.mat_sl_trim) matByName.mat_sl_trim.color.set(p.trim);
        if (matByName.mat_sl_rubber) matByName.mat_sl_rubber.color.set(p.rubber);
        if (matByName.mat_sl_core_glow) {
            matByName.mat_sl_core_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sl_core_glow, gHex, 0.35);
            setNightEmissive(matByName.mat_sl_core_glow, gHex, 1.85);
        }
        if (matByName.mat_sl_beacon) {
            matByName.mat_sl_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_sl_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_sl_beacon, bHex, 1.50);
        }
        if (matByName.mat_sl_hud_screen) {
            setDayEmissive(matByName.mat_sl_hud_screen, bHex, 0.25);
            setNightEmissive(matByName.mat_sl_hud_screen, bHex, 1.25);
        }
    });

    // ---- 1. Static Heavy Base Plinth & 4-Outrigger Leveling Stabilizers ----
    const basePlinth = markNamedPart(makeMesh(
        'sl_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth, 0.88)),
        matArmor
    ));
    basePlinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.015 * S, 0);
    animGroup.add(basePlinth);

    const baseSkirt = makeMesh(
        'sl_base_skirt',
        makeRoundedBox(L.plinthW * 0.84, 0.06 * S, L.plinthD * 0.84, 0.02 * S, 2, 2.4),
        matFrame
    );
    baseSkirt.position.set(0, 0.03 * S, 0);
    animGroup.add(baseSkirt);

    const frontPlate = makeMesh(
        'sl_front_id_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.04 * S, 0.01 * S, 2, 2.5)),
        matFrame
    );
    frontPlate.position.set(0, L.footH + L.plinthH * 0.52, L.plinthD * 0.47);
    animGroup.add(frontPlate);
    mountSurfaceDecal('sl_front_stencil', frontPlate, matStencil, [0.36 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, 0.028 * S], [L.rFoot * 0.78, L.footH], [0, L.footH]
    ], 14);
    const jackCollarGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.09 * S], [0.048 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);

    const outriggerAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    const outriggerTags = ['fl', 'rl', 'rr', 'fr'];
    for (let i = 0; i < 4; i++) {
        const ang = outriggerAngles[i];
        const tag = outriggerTags[i];
        const fx = Math.sin(ang) * L.outriggerSpan;
        const fz = Math.cos(ang) * L.outriggerSpan;
        const ix = Math.sin(ang) * (L.plinthW * 0.34);
        const iz = Math.cos(ang) * (L.plinthD * 0.34);

        const pad = markNamedPart(makeMesh(`sl_foot_pad_${tag}`, footPadGeo, matRubber));
        pad.position.set(fx, 0, fz);
        animGroup.add(pad);

        const jack = makeMesh(`sl_level_jack_${tag}`, jackCollarGeo, matMachined);
        jack.position.set(fx, L.footH - 0.012 * S, fz);
        animGroup.add(jack);

        makeStrutBetween(
            `sl_outrigger_leg_${tag}`,
            [ix, L.footH + L.plinthH * 0.65, iz],
            [fx, L.footH + 0.075 * S, fz],
            [0.056 * S, 0.044 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `sl_outrigger_brace_${tag}`,
            [ix * 0.85, L.footH + L.plinthH + 0.14 * S, iz * 0.85],
            [fx * 0.76, L.footH + 0.10 * S, fz * 0.76],
            0.026 * S,
            matArmor,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();
    jackCollarGeo.dispose();

    // Central armored pedestal column
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.24, 0],
        [L.rPedestal * 1.24, 0.06 * S],
        [L.rPedestal * 1.04, 0.11 * S],
        [L.rPedestal * 0.90, L.pedH * 0.76],
        [L.rPedestal * 1.12, L.pedH * 0.90],
        [L.rPedestal * 1.12, L.pedH],
        [0, L.pedH]
    ], 18);
    const pedestal = markNamedPart(makeMesh('sl_pedestal_column', pedGeo, matArmor));
    pedestal.position.set(0, L.plinthH + L.footH - 0.025 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(L.rPedestal * 1.06, 0.024 * S, 8, 20);
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRing = makeMesh('sl_pedestal_collar', collarRingGeo, matFrame);
    collarRing.position.set(0, L.slewY - 0.055 * S, 0);
    animGroup.add(collarRing);
    collarRingGeo.dispose();

    // Rear power conduit flanges on base plinth
    const portGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.03 * S], [0.045 * S, 0.03 * S], [0.045 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    portGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`sl_power_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matFrame);
        port.position.set(sx * 0.22 * S, L.footH + L.plinthH * 0.45, -L.plinthD * 0.46);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Optional ruggedized battery/generator power pack (mounted low on rear-left plinth, well below turret sweep)
    if (hasPowerPack) {
        const packW = 0.34 * S;
        const packH = 0.24 * S;
        const packD = 0.26 * S;
        const packX = -0.34 * S;
        const packY = L.footH + L.plinthH + packH * 0.42;
        const packZ = -0.32 * S;

        const packBody = markNamedPart(makeMesh(
            'sl_power_pack',
            bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.024 * S, 2, L.smooth)),
            matArmor
        ));
        packBody.position.set(packX, packY, packZ);
        animGroup.add(packBody);

        const packCap = makeMesh(
            'sl_power_pack_cap',
            makeRoundedBox(packW * 0.88, 0.045 * S, packD * 0.88, 0.012 * S, 2, 2.5),
            matFrame
        );
        packCap.position.set(packX, packY + packH * 0.5 + 0.012 * S, packZ);
        animGroup.add(packCap);

        const packLed = makeMesh('sl_power_pack_led', new THREE.SphereGeometry(0.026 * S, 10, 8), matBeacon, false);
        packLed.position.set(packX - packW * 0.25, packY + packH * 0.5 + 0.042 * S, packZ + packD * 0.22);
        animGroup.add(packLed);

        const cablePts = [
            [packX + packW * 0.42, packY + 0.02 * S, packZ + 0.04 * S],
            [packX + packW * 0.62, packY + 0.06 * S, packZ + 0.18 * S],
            [-L.rPedestal * 0.82, L.footH + L.plinthH + 0.24 * S, -0.08 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.024 * S, 0.022 * S, 0.024 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh('sl_power_conduit', cableGeo, matRubber)));
        cableGeo.dispose();
    }

    // ---- 2. 360° Rotating Turret Yaw Pivot & Armored Yoke Cradle ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Cogged slew ring gear (centered at local [0,0,0], radial_y AO)
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.84, 0.46),
        0.075 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('sl_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.036 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    // Turntable yoke deck
    const yokeBase = markNamedPart(makeMesh(
        'sl_yoke_turntable',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.15, 0.11 * S, 0.46 * S, 0.026 * S, 2, L.smooth)),
        matFrame
    ));
    yokeBase.position.set(0, 0.115 * S, 0);
    turretYawPivot.add(yokeBase);

    // Twin U-shaped yoke trunnion arms
    const armH = L.trunnionLocalY - 0.06 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, armH, 0.22 * S, 0.022 * S, 2, L.smooth, 0.84));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.055 * S], [0.072 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`sl_yoke_arm_${tag}`, armGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfW, 0.11 * S + armH * 0.5, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`sl_trunnion_cap_${tag}`, trunnionCapGeo, matMachined);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.42), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);

        const innerAxle = makeMesh(`sl_trunnion_axle_${tag}`, new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.14 * S, 10), matMachined);
        innerAxle.rotation.z = Math.PI * 0.5;
        innerAxle.position.set(sgn * (L.yokeHalfW - 0.06 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(innerAxle);
    }
    armGeo.dispose();
    trunnionCapGeo.dispose();

    // Side-mounted tactical targeting control box on +X (left) yoke arm (hero asymmetry)
    const ctrlBoxW = 0.11 * S;
    const ctrlBoxH = 0.24 * S;
    const ctrlBoxD = 0.22 * S;
    const ctrlBox = markNamedPart(makeMesh(
        'sl_targeting_console',
        makeRecessedPanel(ctrlBoxW, ctrlBoxH, ctrlBoxD, 0.018 * S, 0.018 * S, 0.012 * S, { upAxis: '+x' }),
        matFrame
    ));
    ctrlBox.position.set(L.yokeHalfW + L.yokeArmW * 0.5 + ctrlBoxW * 0.42, L.trunnionLocalY - 0.14 * S, 0.02 * S);
    turretYawPivot.add(ctrlBox);

    mountSurfaceDecal('sl_console_hud', ctrlBox, matHudScreen, [0.16 * S, 0.18 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: turretYawPivot
    });

    const consoleBeacon = makeMesh('sl_console_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matBeacon, false);
    consoleBeacon.position.set(L.yokeHalfW + L.yokeArmW * 0.5 + ctrlBoxW * 0.45, L.trunnionLocalY - 0.005 * S, 0.07 * S);
    turretYawPivot.add(consoleBeacon);

    // ---- 3. Pitching Searchlight Drum Housing & Optical Core ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 18] }
    }));

    const drumAimOffset = makeOffsetGroup(barrelPitchPivot, 'drum_aim_offset', { rot: [-0.14, 0, 0] });

    // Main watertight cylindrical-tapered searchlight drum (lathe Y -> rotated +Z forward)
    const drumGeo = makeLatheProfile([
        [0, L.drumRearZ],
        [L.rDrum * 0.72, L.drumRearZ],
        [L.rDrum * 0.88, L.drumRearZ + 0.06 * S],
        [L.rDrum * 0.94, 0.0],
        [L.rDrum * 1.04, L.drumFrontZ - 0.08 * S],
        [L.rDrum * 1.08, L.drumFrontZ],
        [L.rLens, L.drumFrontZ],
        [L.rLens * 0.86, L.drumFrontZ - 0.16 * S],
        [0, L.drumFrontZ - 0.18 * S]
    ], 24);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumBody = markNamedPart(makeMesh('sl_lamp_drum', drumGeo, matArmor));
    drumAimOffset.add(drumBody);
    drumGeo.dispose();

    // Heavy front bezel collar ring
    const bezelGeo = new THREE.TorusGeometry(L.rDrum * 1.04, 0.036 * S, 10, 24);
    const frontBezel = markNamedPart(makeMesh('sl_front_bezel', bezelGeo, matFrame));
    frontBezel.position.set(0, 0, L.drumFrontZ - 0.012 * S);
    drumAimOffset.add(frontBezel);
    bezelGeo.dispose();

    // Brass accent clamp band around mid-drum
    const midBandGeo = new THREE.TorusGeometry(L.rDrum * 0.96, 0.020 * S, 8, 24);
    const midBand = makeMesh('sl_drum_clamp_band', midBandGeo, matTrim);
    midBand.position.set(0, 0, -0.02 * S);
    drumAimOffset.add(midBand);
    midBandGeo.dispose();

    // 6 radial heat-sink cooling fins around rear barrel
    const finGeo = makeRoundedBox(0.032 * S, 0.075 * S, 0.22 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 6; f++) {
        const ang = (f / 6) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`sl_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(Math.cos(ang) * (L.rDrum * 0.91), Math.sin(ang) * (L.rDrum * 0.91), L.drumRearZ + 0.17 * S);
        fin.rotation.z = ang - Math.PI * 0.5;
        drumAimOffset.add(fin);
    }
    finGeo.dispose();

    // Rear high-voltage warning dial decal on circular rear cap
    mountSurfaceDecal('sl_rear_warning_dial', drumBody, matRearDial, [L.rDrum * 1.15, L.rDrum * 1.15], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: drumAimOffset
    });

    // Twin rear manual aiming handles
    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * (L.rDrum * 0.62), 0.11 * S, L.drumRearZ + 0.04 * S],
            [sgn * (L.rDrum * 0.72), 0.10 * S, L.drumRearZ - 0.11 * S],
            [sgn * (L.rDrum * 0.72), -0.10 * S, L.drumRearZ - 0.11 * S],
            [sgn * (L.rDrum * 0.62), -0.11 * S, L.drumRearZ + 0.04 * S]
        ];
        const hGeo = makeTaperedTube(handlePts, 0.020 * S, 12, 8);
        drumAimOffset.add(markNamedPart(makeMesh(`sl_rear_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matRubber)));
        hGeo.dispose();
    }

    // Parabolic reflector dish + Energy Core pivot + Fresnel glass lens
    const reflGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 0.48, 0.03 * S],
        [L.rLens * 0.92, 0.14 * S],
        [L.rLens * 0.96, 0.14 * S],
        [L.rLens * 0.50, 0.015 * S],
        [0, -0.01 * S]
    ], 22);
    reflGeo.rotateX(Math.PI * 0.5);
    const reflector = markNamedPart(makeMesh('sl_parabolic_reflector', reflGeo, matReflector));
    reflector.position.set(0, 0, L.drumFrontZ - 0.16 * S);
    drumAimOffset.add(reflector);
    reflGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', drumAimOffset, [0, 0, L.drumFrontZ - 0.075 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const emitterBulb = markNamedPart(makeMesh('sl_xenon_emitter', new THREE.SphereGeometry(L.rCore, 14, 12), matCoreGlow, false));
    corePivot.add(emitterBulb);

    const emitterRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.014 * S, 8, 18);
    corePivot.add(makeMesh('sl_emitter_ring', emitterRingGeo, matTrim));
    emitterRingGeo.dispose();

    // 3 spider struts anchoring the xenon core to the bezel wall
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.5;
        makeStrutBetween(
            `sl_emitter_strut_${k + 1}`,
            [Math.cos(ang) * (L.rCore * 1.1), Math.sin(ang) * (L.rCore * 1.1), L.drumFrontZ - 0.075 * S],
            [Math.cos(ang) * (L.rLens * 0.95), Math.sin(ang) * (L.rLens * 0.95), L.drumFrontZ - 0.045 * S],
            0.012 * S,
            matMachined,
            { embed: 0.015 * S, radialSeg: 6, parent: drumAimOffset }
        );
    }

    // Armored Fresnel glass cover lens
    const lensGeo = makeLatheProfile([
        [0, 0.032 * S],
        [L.rLens * 0.65, 0.026 * S],
        [L.rLens * 0.96, 0.008 * S],
        [L.rLens * 0.96, -0.006 * S],
        [0, -0.006 * S]
    ], 22);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensGlass = markNamedPart(makeMesh('sl_fresnel_lens', lensGeo, matLensGlass, false));
    lensGlass.position.set(0, 0, L.drumFrontZ - 0.012 * S);
    drumAimOffset.add(lensGlass);
    lensGeo.dispose();

    // Top tactical Picatinny rail & asymmetric side-mounted laser rangefinder pod
    const topRail = markNamedPart(makeMesh(
        'sl_top_optic_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.34 * S, 0.008 * S, 1, 2.6)),
        matFrame
    ));
    topRail.position.set(0, L.rDrum + 0.022 * S, -0.01 * S);
    drumAimOffset.add(topRail);

    const rangePod = markNamedPart(makeMesh(
        'sl_laser_rangefinder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.11 * S, 0.22 * S, 0.016 * S, 2, L.smooth)),
        matArmor
    ));
    rangePod.position.set(-L.rDrum * 0.86, L.rDrum * 0.58, 0.02 * S);
    drumAimOffset.add(rangePod);

    const rangeLens = makeMesh('sl_rangefinder_lens', new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.03 * S, 12), matBeacon, false);
    rangeLens.rotation.x = Math.PI * 0.5;
    rangeLens.position.set(-L.rDrum * 0.86, L.rDrum * 0.58, 0.13 * S);
    drumAimOffset.add(rangeLens);

    // Optional Armored Glare Hood, Side Shields & Front Protective Grille
    if (hasArmoredHood) {
        const hoodGroup = makeGroup('sl_armored_hood_group');
        const topHood = markNamedPart(makeMesh(
            'sl_top_glare_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 1.92, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.5)),
            matArmor
        ));
        topHood.position.set(0, L.rDrum * 1.06, L.drumFrontZ + 0.095 * S);
        topHood.rotation.x = 0.08;
        hoodGroup.add(topHood);

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.rDrum * 1.25, 0.20 * S, 0.010 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`sl_hood_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
            cheek.position.set(sgn * (L.rDrum * 1.03), L.rDrum * 0.36, L.drumFrontZ + 0.075 * S);
            hoodGroup.add(cheek);
        }
        cheekGeo.dispose();

        const barGeo = makeRoundedBox(L.rLens * 1.98, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6);
        for (let b = -1; b <= 1; b++) {
            const bar = makeMesh(`sl_grille_bar_${b + 2}`, barGeo, matFrame);
            bar.position.set(0, b * (L.rLens * 0.48), L.drumFrontZ + 0.048 * S);
            hoodGroup.add(bar);
        }
        barGeo.dispose();
        drumAimOffset.add(hoodGroup);
    }

    // ---- 4. Coupled Telescoping Hydraulic Elevation Piston ----
    buildTelescopingPiston(
        'sl_pitch_piston',
        turretYawPivot,
        [0, 0.14 * S, -0.15 * S],
        drumAimOffset,
        [0, -L.rDrum * 0.88, -0.16 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matMachined },
        { embed: 0.022 * S, maxStrokeRatio: 1.85 }
    );

    // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', drumAimOffset, [0, 0, L.drumFrontZ + 0.06 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('optic_rail', drumAimOffset, [0, L.rDrum + 0.05 * S, -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [-0.22 * S, L.footH + L.plinthH * 0.45, -L.plinthD * 0.56], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [0.22 * S, L.footH + L.plinthH * 0.45, -L.plinthD * 0.56], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([basePlinth, pedestal], { name: 'col_sl_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([yokeBase, ctrlBox], { name: 'col_sl_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(drumBody, { name: 'col_sl_drum', type: 'capsule', axis: 'z', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}