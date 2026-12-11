// Asset: heavy_machine_gun_tripod | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy tripod-mounted machine gun emplacement with 360° yaw pintle, elevation cradle, and prismatic recoil barrel.

export const meta = {
    id: 'heavy_machine_gun_tripod',
    name: 'Heavy Machine Gun Tripod',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_emplacement', 'rotary_machinery', 'weapon_mount'],
    sceneTags: ['military', 'tactics', 'tripod', 'machine_gun', 'turret', 'emplacement', 'heavy_weapon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'urban_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        hasOpticScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Drab Emplacement',
            values: { colorway: 'olive_drab', accentColor: '', barrelLength: 1.0, hasGunShield: true, hasOpticScope: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Mount',
            values: { colorway: 'urban_stealth', accentColor: '', barrelLength: 0.85, hasGunShield: false, hasOpticScope: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Desert Bastion',
            values: { colorway: 'desert_tan', accentColor: '', barrelLength: 1.25, hasGunShield: true, hasOpticScope: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Laser Sight',
            values: { colorway: 'urban_stealth', accentColor: '#00E5FF', barrelLength: 1.05, hasGunShield: true, hasOpticScope: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unshielded Long-Barrel',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', barrelLength: 1.15, hasGunShield: false, hasOpticScope: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sandbag_bunker_barricade', 'ammunition_supply_crate', 'tactical_radar_dish', 'armored_recon_humvee'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'urban_stealth'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.85, 1.25, 1.0);
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const hasOpticScope = options.hasOpticScope !== undefined ? Boolean(options.hasOpticScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasGunShield, hasOpticScope, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_drab: { paint: '#4B5B3E', receiver: '#363C44', barrel: '#5A636E', brass: '#D4A24C', rubber: '#23262C', glow: '#3FB950' },
        desert_tan: { paint: '#B89B72', receiver: '#3E4248', barrel: '#646C76', brass: '#D4A24C', rubber: '#26282C', glow: '#FF9E2C' },
        urban_stealth: { paint: '#454C56', receiver: '#2B3038', barrel: '#525B66', brass: '#C89B48', rubber: '#1C1F24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hubY: 0.78 * S,
        pintleY: 0.92 * S,
        trunnionOffY: 0.16 * S,
        footH: 0.045 * S,
        frontLegSpan: 0.72 * S,
        rearLegSpan: 0.82 * S,
        rHub: 0.088 * S,
        rLegTube: 0.026 * S,
        recW: 0.165 * S,
        recH: 0.175 * S,
        recL: 0.62 * S,
        barrelLen: 0.78 * barrelLength * S,
        jacketLen: 0.28 * S,
        rBarrel: 0.028 * S,
        rJacket: 0.052 * S,
        recoilStroke: 0.085 * S,
        hasGunShield,
        hasOpticScope
    });

    const matPaint = makeMat('mat_hmg_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.62, metalness: 0.16, hdrMetalness: 0.26,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matReceiver = makeMat('mat_hmg_receiver', 'secondary_trim', {
        color: pal.receiver, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBarrel = makeMat('mat_hmg_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_hmg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_hmg_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hmg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_hmg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matAmmoDecal = makeCanvasDecal('mat_hmg_ammo_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8C95A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = '#E8C95A';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('50 CAL', w * 0.5, h * 0.46, w - 44);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('100 RDS BALL', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 192, roughness: 0.65, metalness: 0.05 });

    const matShieldDecal = makeCanvasDecal('mat_hmg_shield_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8C95A';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.80, h * 0.44);
        ctx2d.lineTo(w * 0.70, h * 0.54);
        ctx2d.lineTo(w * 0.5, h * 0.35);
        ctx2d.lineTo(w * 0.30, h * 0.54);
        ctx2d.lineTo(w * 0.20, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.font = 'bold 40px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HVY-04', w * 0.5, h * 0.82, w - 36);
    }, { width: 256, height: 256, roughness: 0.64, metalness: 0.06 });

    const matRearDecal = makeCanvasDecal('mat_hmg_rear_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('M2-TACTICAL', w * 0.5, h * 0.42, w - 32);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SAFE // AUTO', w * 0.5, h * 0.76, w - 32);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hmg_paint) matByName.mat_hmg_paint.color.set(p.paint);
        if (matByName.mat_hmg_receiver) matByName.mat_hmg_receiver.color.set(p.receiver);
        if (matByName.mat_hmg_barrel) matByName.mat_hmg_barrel.color.set(p.barrel);
        if (matByName.mat_hmg_brass) matByName.mat_hmg_brass.color.set(p.brass);
        if (matByName.mat_hmg_rubber) matByName.mat_hmg_rubber.color.set(p.rubber);
        if (matByName.mat_hmg_glow) {
            matByName.mat_hmg_glow.color.set(g);
            setDayEmissive(matByName.mat_hmg_glow, g, 0.30);
            setNightEmissive(matByName.mat_hmg_glow, g, 1.6);
        }
    });

    // ---- 1. Static Tripod Base & T&E Traverse Rail ----
    const tripodMeshes = [];
    const hubGeo = makeLatheProfile([
        [0, -0.09 * S], [0.055 * S, -0.09 * S], [0.068 * S, -0.06 * S],
        [L.rHub, -0.04 * S], [L.rHub, 0.05 * S], [0.072 * S, 0.065 * S], [0, 0.065 * S]
    ], 14);
    const tripodHub = markNamedPart(makeMesh('tripod_pintle_hub', hubGeo, matReceiver));
    tripodHub.position.set(0, L.hubY, 0);
    animGroup.add(tripodHub);
    tripodMeshes.push(tripodHub);
    hubGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.14 * S],
        [0.054 * S, 0.14 * S], [0.054 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const pintleStem = makeMesh('tripod_pintle_stem', stemGeo, matBarrel);
    pintleStem.position.set(0, L.hubY + 0.02 * S, 0);
    animGroup.add(pintleStem);
    tripodMeshes.push(pintleStem);
    stemGeo.dispose();

    const lockKnob = makeMesh('tripod_pintle_lock', makeRoundedBox(0.055 * S, 0.032 * S, 0.032 * S, 0.007 * S, 1, 2.5), matBrass);
    lockKnob.position.set(-0.078 * S, L.hubY + 0.07 * S, 0);
    animGroup.add(lockKnob);

    const legSpecs = [
        { tag: 'front', az: 0, span: L.frontLegSpan },
        { tag: 'rear_l', az: 132 * Math.PI / 180, span: L.rearLegSpan },
        { tag: 'rear_r', az: -132 * Math.PI / 180, span: L.rearLegSpan }
    ];
    const rearMidPts = [];
    let frontUpperPt = [0, L.hubY * 0.62, L.frontLegSpan * 0.38];

    const lugGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.092 * S, 0.012 * S, 1, 2.5);
    const footPadGeo = makeRoundedBox(0.115 * S, L.footH, 0.145 * S, 0.010 * S, 1, 2.5);
    const spadeGeo = makeRoundedBox(0.105 * S, 0.075 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    const clampGeo = makeRoundedBox(0.074 * S, 0.052 * S, 0.074 * S, 0.010 * S, 1, 2.5);

    for (const ls of legSpecs) {
        const dx = Math.sin(ls.az);
        const dz = Math.cos(ls.az);
        const topPt = [dx * 0.065 * S, L.hubY - 0.025 * S, dz * 0.065 * S];
        const botPt = [dx * ls.span, L.footH * 0.55, dz * ls.span];
        const midPt = [
            topPt[0] + (botPt[0] - topPt[0]) * 0.48,
            topPt[1] + (botPt[1] - topPt[1]) * 0.48,
            topPt[2] + (botPt[2] - topPt[2]) * 0.48
        ];
        if (ls.tag === 'front') {
            frontUpperPt = [
                topPt[0] + (botPt[0] - topPt[0]) * 0.36,
                topPt[1] + (botPt[1] - topPt[1]) * 0.36,
                topPt[2] + (botPt[2] - topPt[2]) * 0.36
            ];
        } else {
            rearMidPts.push(midPt);
        }

        const lug = makeMesh(`tripod_lug_${ls.tag}`, lugGeo, matReceiver);
        lug.position.set(dx * 0.078 * S, L.hubY - 0.018 * S, dz * 0.078 * S);
        lug.rotation.y = ls.az;
        animGroup.add(lug);

        const legUpper = makeStrutBetween(`tripod_leg_upper_${ls.tag}`, topPt, midPt, [L.rLegTube * 1.18, L.rLegTube * 1.12], matPaint, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        const legLower = makeStrutBetween(`tripod_leg_lower_${ls.tag}`, midPt, botPt, [L.rLegTube * 0.90, L.rLegTube * 0.85], matReceiver, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });
        tripodMeshes.push(legUpper, legLower);

        const clampBox = makeMesh(`tripod_leg_clamp_${ls.tag}`, clampGeo, matReceiver);
        clampBox.position.set(midPt[0], midPt[1], midPt[2]);
        clampBox.rotation.y = ls.az;
        animGroup.add(clampBox);

        const foot = makeMesh(`tripod_foot_${ls.tag}`, footPadGeo, matRubber);
        foot.position.set(botPt[0], L.footH * 0.5, botPt[2]);
        foot.rotation.y = ls.az;
        animGroup.add(foot);
        tripodMeshes.push(foot);

        const spade = makeMesh(`tripod_spade_${ls.tag}`, spadeGeo, matPaint);
        spade.position.set(botPt[0] + dx * 0.048 * S, L.footH + 0.028 * S, botPt[2] + dz * 0.048 * S);
        spade.rotation.y = ls.az;
        spade.rotation.x = 0.22;
        animGroup.add(spade);
    }
    lugGeo.dispose();
    footPadGeo.dispose();
    spadeGeo.dispose();
    clampGeo.dispose();

    const traverseBar = markNamedPart(makeStrutBetween('tripod_traverse_bar', rearMidPts[0], rearMidPts[1], [0.020 * S, 0.020 * S], matBarrel, { embed: 0.022 * S, radialSeg: 10, parent: animGroup }));
    const tbarCenter = [0, (rearMidPts[0][1] + rearMidPts[1][1]) * 0.5, (rearMidPts[0][2] + rearMidPts[1][2]) * 0.5];
    const tbarClamp = makeMesh('tripod_tbar_clamp', makeRoundedBox(0.095 * S, 0.068 * S, 0.072 * S, 0.010 * S, 1, 2.5), matReceiver);
    tbarClamp.position.set(tbarCenter[0], tbarCenter[1], tbarCenter[2]);
    animGroup.add(tbarClamp);
    tripodMeshes.push(traverseBar, tbarClamp);

    makeStrutBetween('tripod_brace_front', [0, L.hubY - 0.075 * S, 0.015 * S], frontUpperPt, [0.015 * S, 0.015 * S], matReceiver, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tripod_brace_rear', [0, L.hubY - 0.075 * S, -0.015 * S], tbarCenter, [0.015 * S, 0.015 * S], matReceiver, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

    // ---- 2. Turret Yaw Pivot (360° Pintle Cradle + Side Ammo Box) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.pintleY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const cradleBase = markNamedPart(makeMesh('cradle_base_block', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matReceiver));
    cradleBase.position.set(0, 0.032 * S, 0);
    turretYawPivot.add(cradleBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.175 * S, 0.145 * S, 0.008 * S, 2, 2.5));
    const bossGeo = makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 12);
    bossGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`cradle_trunnion_cheek_${tag}`, cheekGeo, matReceiver);
        cheek.position.set(sgn * 0.105 * S, 0.115 * S, 0);
        turretYawPivot.add(cheek);

        const boss = makeMesh(`cradle_trunnion_boss_${tag}`, bossGeo, matBrass);
        boss.position.set(sgn * 0.125 * S, L.trunnionOffY, 0);
        turretYawPivot.add(boss);
    }
    cheekGeo.dispose();
    bossGeo.dispose();

    makeStrutBetween('cradle_te_screw', [0, 0.02 * S, -0.09 * S], [0, 0.11 * S, -0.175 * S], [0.014 * S, 0.014 * S], matBarrel, { embed: 0.016 * S, radialSeg: 8, parent: turretYawPivot });
    const elevWheelGeo = new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 16);
    elevWheelGeo.rotateX(Math.PI * 0.5);
    const elevWheel = makeMesh('cradle_elev_handwheel', elevWheelGeo, matBrass);
    elevWheel.position.set(0, 0.068 * S, -0.142 * S);
    turretYawPivot.add(elevWheel);
    elevWheelGeo.dispose();

    // Side-mounted .50 Cal Ammo Tray & Can (+X Left side, co-rotating with yaw)
    makeStrutBetween('ammo_tray_arm', [0.09 * S, 0.03 * S, 0.02 * S], [0.22 * S, 0.025 * S, 0.02 * S], [0.018 * S, 0.018 * S], matReceiver, { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot });
    const ammoShelf = makeMesh('ammo_tray_shelf', makeRoundedBox(0.165 * S, 0.026 * S, 0.28 * S, 0.006 * S, 1, 2.5), matReceiver);
    ammoShelf.position.set(0.22 * S, 0.022 * S, 0.02 * S);
    turretYawPivot.add(ammoShelf);

    const ammoCan = markNamedPart(makeMesh('ammo_supply_can', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.185 * S, 0.26 * S, 0.014 * S, 2, 2.5)), matPaint));
    ammoCan.position.set(0.22 * S, 0.125 * S, 0.02 * S);
    turretYawPivot.add(ammoCan);

    const ammoLid = makeMesh('ammo_can_lid', makeRoundedBox(0.156 * S, 0.032 * S, 0.272 * S, 0.008 * S, 1, 2.5), matPaint);
    ammoLid.position.set(0.22 * S, 0.224 * S, 0.02 * S);
    turretYawPivot.add(ammoLid);

    const ammoClasp = makeMesh('ammo_can_clasp', makeRoundedBox(0.042 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
    ammoClasp.position.set(0.22 * S, 0.185 * S, 0.152 * S);
    turretYawPivot.add(ammoClasp);

    mountSurfaceDecal('ammo_can_stencil', ammoCan, matAmmoDecal, [0.18 * S, 0.12 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: turretYawPivot
    });

    // Brass Ammunition Belt arching from Ammo Can into Receiver Feed Tray
    const beltPts = [
        [0.19 * S, 0.225 * S, 0.04 * S],
        [0.175 * S, 0.268 * S, 0.04 * S],
        [0.125 * S, 0.255 * S, 0.04 * S],
        [0.075 * S, 0.215 * S, 0.04 * S]
    ];
    const beltGeo = makeTaperedTube(beltPts, [0.022 * S, 0.024 * S, 0.024 * S, 0.022 * S], 12, 8, {
        profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1]
    });
    const ammoBelt = markNamedPart(makeMesh('ammo_brass_belt', beltGeo, matBrass));
    turretYawPivot.add(ammoBelt);
    beltGeo.dispose();

    const shellGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const t = i / 4;
        const bx = (0.182 - t * 0.095) * S;
        const by = (0.238 + Math.sin(t * Math.PI) * 0.032 - t * 0.015) * S;
        const shell = makeMesh(`ammo_shell_link_${i + 1}`, shellGeo, matBrass);
        shell.position.set(bx, by, 0.04 * S);
        turretYawPivot.add(shell);
    }
    shellGeo.dispose();

    // ---- 3. Barrel Pitch Pivot (Main Receiver, Spade Grips, Shield, Optic) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionOffY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 15] }
    }));

    const receiver = markNamedPart(makeMesh('hmg_main_receiver', bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recL, 0.020 * S, 2, 2.55)), matReceiver));
    receiver.position.set(0, 0.015 * S, 0.02 * S);
    barrelPitchPivot.add(receiver);

    // Side recessed bolt-track panels (+X and -X)
    const sideRecessGeoL = makeRecessedPanel(0.022 * S, 0.095 * S, 0.44 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
    const sideRecessL = makeMesh('hmg_receiver_panel_l', sideRecessGeoL, matPaint);
    sideRecessL.position.set(L.recW * 0.5 + 0.008 * S, 0.018 * S, 0.02 * S);
    barrelPitchPivot.add(sideRecessL);
    sideRecessGeoL.dispose();

    const sideRecessGeoR = makeRecessedPanel(0.022 * S, 0.095 * S, 0.44 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' });
    const sideRecessR = makeMesh('hmg_receiver_panel_r', sideRecessGeoR, matPaint);
    sideRecessR.position.set(-(L.recW * 0.5 + 0.008 * S), 0.018 * S, 0.02 * S);
    barrelPitchPivot.add(sideRecessR);
    sideRecessGeoR.dispose();

    // Top hinged feed cover & Picatinny rail
    const feedCover = markNamedPart(makeMesh('hmg_feed_cover', bakeConvexEdgeHighlight(makeRoundedBox(L.recW - 0.018 * S, 0.036 * S, 0.42 * S, 0.009 * S, 2, 2.5)), matPaint));
    feedCover.position.set(0, L.recH * 0.5 + 0.024 * S, -0.02 * S);
    barrelPitchPivot.add(feedCover);

    const railRibGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.5);
    for (let r = 0; r < 5; r++) {
        const rib = makeMesh(`hmg_top_rail_rib_${r + 1}`, railRibGeo, matBarrel);
        rib.position.set(0, L.recH * 0.5 + 0.044 * S, -0.14 * S + r * 0.055 * S);
        barrelPitchPivot.add(rib);
    }
    railRibGeo.dispose();

    // Charging handle (-X right side)
    makeStrutBetween('hmg_charging_stem', [-L.recW * 0.48, 0.015 * S, -0.06 * S], [-L.recW * 0.85, 0.015 * S, -0.06 * S], [0.012 * S, 0.012 * S], matBarrel, { embed: 0.014 * S, radialSeg: 8, parent: barrelPitchPivot });
    const chargeKnob = makeMesh('hmg_charging_knob', makeRoundedBox(0.036 * S, 0.058 * S, 0.034 * S, 0.008 * S, 1, 2.5), matRubber);
    chargeKnob.position.set(-L.recW * 0.88, 0.015 * S, -0.06 * S);
    barrelPitchPivot.add(chargeKnob);

    // Forward Carry Handle
    const carryPts = [
        [0, L.recH * 0.5 + 0.012 * S, 0.22 * S],
        [0.055 * S, L.recH * 0.5 + 0.088 * S, 0.25 * S],
        [0.055 * S, L.recH * 0.5 + 0.088 * S, 0.35 * S],
        [0, L.recH * 0.5 + 0.012 * S, 0.37 * S]
    ];
    const carryGeo = makeTaperedTube(carryPts, 0.012 * S, 12, 8);
    barrelPitchPivot.add(makeMesh('hmg_carry_handle', carryGeo, matBarrel));
    carryGeo.dispose();
    const carryGrip = makeMesh('hmg_carry_grip', makeRoundedBox(0.032 * S, 0.032 * S, 0.092 * S, 0.008 * S, 1, 2.5), matRubber);
    carryGrip.position.set(0.055 * S, L.recH * 0.5 + 0.088 * S, 0.30 * S);
    barrelPitchPivot.add(carryGrip);

    // Rear Backplate, Recoil Buffer & Twin Spade Grips
    const backplate = markNamedPart(makeMesh('hmg_rear_backplate', bakeConvexEdgeHighlight(makeRoundedBox(L.recW + 0.016 * S, L.recH + 0.012 * S, 0.052 * S, 0.012 * S, 2, 2.5)), matReceiver));
    backplate.position.set(0, 0.015 * S, -0.295 * S);
    barrelPitchPivot.add(backplate);

    mountSurfaceDecal('hmg_rear_plate_stencil', backplate, matRearDecal, [0.14 * S, 0.072 * S], {
        face: '-z', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: barrelPitchPivot
    });

    const bufferGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.085 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]], 12);
    bufferGeo.rotateX(-Math.PI * 0.5);
    const bufferTube = makeMesh('hmg_recoil_buffer', bufferGeo, matBarrel);
    bufferTube.position.set(0, -0.022 * S, -0.315 * S);
    barrelPitchPivot.add(bufferTube);
    bufferGeo.dispose();

    const spadeGuardGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.5);
    const guardTop = makeMesh('hmg_spade_guard_top', spadeGuardGeo, matReceiver);
    guardTop.position.set(0, 0.086 * S, -0.355 * S);
    const guardBot = makeMesh('hmg_spade_guard_bot', spadeGuardGeo, matReceiver);
    guardBot.position.set(0, -0.058 * S, -0.355 * S);
    barrelPitchPivot.add(guardTop, guardBot);
    spadeGuardGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -0.068 * S], [0.020 * S, -0.068 * S], [0.024 * S, -0.035 * S],
        [0.024 * S, 0.035 * S], [0.020 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const grip = makeMesh(`hmg_spade_grip_${sgn > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
        grip.position.set(sgn * 0.096 * S, 0.014 * S, -0.388 * S);
        barrelPitchPivot.add(grip);
    }
    gripGeo.dispose();

    const butterflyTrigger = markNamedPart(makeMesh('hmg_butterfly_trigger', makeRoundedBox(0.082 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass));
    butterflyTrigger.position.set(0, 0.044 * S, -0.352 * S);
    barrelPitchPivot.add(butterflyTrigger);

    // Barrel Support Collar & Perforated Cooling Jacket
    const jacketGeo = makeLatheProfile([
        [0, 0], [L.rJacket * 1.18, 0], [L.rJacket * 1.18, 0.045 * S],
        [L.rJacket, 0.055 * S], [L.rJacket, L.jacketLen], [L.rJacket * 0.84, L.jacketLen + 0.018 * S], [0, L.jacketLen + 0.018 * S]
    ], 14);
    jacketGeo.rotateX(Math.PI * 0.5);
    const coolingJacket = markNamedPart(makeMesh('hmg_cooling_jacket', jacketGeo, matReceiver));
    coolingJacket.position.set(0, 0.015 * S, 0.31 * S);
    barrelPitchPivot.add(coolingJacket);
    jacketGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rJacket * 1.03, 0.008 * S, 8, 16);
    for (let k = 0; k < 3; k++) {
        const ring = makeMesh(`hmg_cooling_ring_${k + 1}`, ringGeo, matBarrel);
        ring.position.set(0, 0.015 * S, 0.39 * S + k * 0.075 * S);
        barrelPitchPivot.add(ring);
    }
    ringGeo.dispose();

    // Conditional Structure 1: Armored Gun Shield
    if (L.hasGunShield) {
        const shieldZ = 0.345 * S;
        makeStrutBetween('shield_mount_l', [0.068 * S, 0.015 * S, 0.25 * S], [0.165 * S, 0.055 * S, shieldZ], [0.016 * S, 0.016 * S], matReceiver, { embed: 0.02 * S, radialSeg: 8, parent: barrelPitchPivot });
        makeStrutBetween('shield_mount_r', [-0.068 * S, 0.015 * S, 0.25 * S], [-0.165 * S, 0.055 * S, shieldZ], [0.016 * S, 0.016 * S], matReceiver, { embed: 0.02 * S, radialSeg: 8, parent: barrelPitchPivot });

        const shieldLower = markNamedPart(makeMesh('hmg_gun_shield_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.26 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matPaint));
        shieldLower.position.set(0, 0.025 * S, shieldZ);
        barrelPitchPivot.add(shieldLower);

        const shieldUpper = markNamedPart(makeMesh('hmg_gun_shield_upper', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.24 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matPaint));
        shieldUpper.position.set(0, 0.248 * S, shieldZ - 0.028 * S);
        shieldUpper.rotation.x = -0.22;
        barrelPitchPivot.add(shieldUpper);

        const visorFrameGeo = makeRecessedPanel(0.22 * S, 0.088 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
        const visorFrame = makeMesh('hmg_shield_visor_frame', visorFrameGeo, matReceiver);
        visorFrame.position.set(0, 0.255 * S, shieldZ - 0.015 * S);
        visorFrame.rotation.x = -0.22;
        barrelPitchPivot.add(visorFrame);
        visorFrameGeo.dispose();

        const visorGlass = makeMesh('hmg_shield_visor_glass', makeRoundedBox(0.18 * S, 0.052 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlass, false);
        visorGlass.position.set(0, 0.255 * S, shieldZ - 0.012 * S);
        visorGlass.rotation.x = -0.22;
        barrelPitchPivot.add(visorGlass);

        const wingGeo = makeRoundedBox(0.026 * S, 0.42 * S, 0.13 * S, 0.007 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`hmg_shield_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matPaint);
            wing.position.set(sgn * 0.295 * S, 0.125 * S, shieldZ - 0.055 * S);
            wing.rotation.y = sgn * 0.32;
            barrelPitchPivot.add(wing);
        }
        wingGeo.dispose();

        const boltGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`hmg_shield_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.22 * S, 0.055 * S, shieldZ + 0.016 * S);
            barrelPitchPivot.add(bolt);
        }
        boltGeo.dispose();

        mountSurfaceDecal('hmg_shield_chevron', shieldLower, matShieldDecal, [0.16 * S, 0.16 * S], {
            face: '+z', offsetUV: [-0.15 * S, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: barrelPitchPivot
        });
    }

    // Conditional Structure 2: Tactical Thermal Optic + Laser Module (or Iron Sights)
    if (L.hasOpticScope) {
        const opticY = L.recH * 0.5 + 0.088 * S;
        const riser = makeMesh('hmg_optic_riser', makeRoundedBox(0.068 * S, 0.044 * S, 0.145 * S, 0.008 * S, 1, 2.5), matReceiver);
        riser.position.set(0, L.recH * 0.5 + 0.056 * S, -0.04 * S);
        barrelPitchPivot.add(riser);

        const opticBody = markNamedPart(makeMesh('hmg_optic_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.084 * S, 0.185 * S, 0.014 * S, 2, 2.5)), matReceiver));
        opticBody.position.set(0, opticY + 0.022 * S, -0.04 * S);
        barrelPitchPivot.add(opticBody);

        const lensRingGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.035 * S], [0.028 * S, 0.035 * S], [0, 0.025 * S]], 12);
        lensRingGeo.rotateX(Math.PI * 0.5);
        const frontLensRing = makeMesh('hmg_optic_front_ring', lensRingGeo, matBarrel);
        frontLensRing.position.set(0, opticY + 0.022 * S, 0.048 * S);
        barrelPitchPivot.add(frontLensRing);
        lensRingGeo.dispose();

        const lensGlass = makeMesh('hmg_optic_lens', new THREE.SphereGeometry(0.028 * S, 12, 8), matGlass, false);
        lensGlass.scale.set(1, 1, 0.35);
        lensGlass.position.set(0, opticY + 0.022 * S, 0.072 * S);
        barrelPitchPivot.add(lensGlass);

        const reticleLed = makeMesh('hmg_optic_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
        reticleLed.position.set(0.026 * S, opticY + 0.056 * S, -0.125 * S);
        barrelPitchPivot.add(reticleLed);

        const laserBox = makeMesh('hmg_laser_module', makeRoundedBox(0.048 * S, 0.044 * S, 0.115 * S, 0.008 * S, 1, 2.5), matPaint);
        laserBox.position.set(-0.066 * S, opticY + 0.018 * S, -0.02 * S);
        barrelPitchPivot.add(laserBox);

        const laserDot = makeMesh('hmg_laser_emitter', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
        laserDot.position.set(-0.066 * S, opticY + 0.018 * S, 0.040 * S);
        barrelPitchPivot.add(laserDot);
    } else {
        const rearSight = makeMesh('hmg_iron_sight_rear', makeRoundedBox(0.058 * S, 0.064 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBarrel);
        rearSight.position.set(0, L.recH * 0.5 + 0.065 * S, -0.16 * S);
        const frontSight = makeMesh('hmg_iron_sight_front', makeRoundedBox(0.044 * S, 0.058 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBarrel);
        frontSight.position.set(0, L.recH * 0.5 + 0.058 * S, 0.26 * S);
        const sightDot = makeMesh('hmg_iron_sight_tritium', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
        sightDot.position.set(0, L.recH * 0.5 + 0.082 * S, 0.26 * S);
        barrelPitchPivot.add(rearSight, frontSight, sightDot);
    }

    // ---- 4. Prismatic Recoil Pivot (Heavy Barrel & Slotted Flash Hider) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.015 * S, 0.32 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rBarrel * 1.38, -0.04 * S], [L.rBarrel * 1.38, 0.24 * S],
        [L.rBarrel * 1.12, 0.27 * S], [L.rBarrel * 0.96, L.barrelLen * 0.82],
        [L.rBarrel * 1.18, L.barrelLen * 0.85], [L.rBarrel * 1.18, L.barrelLen * 0.90],
        [L.rBarrel * 0.90, L.barrelLen * 0.92], [L.rBarrel * 0.90, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const heavyBarrel = markNamedPart(makeMesh('hmg_heavy_barrel', barrelGeo, matBarrel));
    recoilPivot.add(heavyBarrel);
    barrelGeo.dispose();

    const brakeGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.25, 0], [L.rBarrel * 1.48, 0.035 * S],
        [L.rBarrel * 1.48, 0.115 * S], [L.rBarrel * 1.12, 0.125 * S], [0, 0.125 * S]
    ], 12);
    brakeGeo.rotateX(Math.PI * 0.5);
    const muzzleBrake = markNamedPart(makeMesh('hmg_muzzle_brake', brakeGeo, matReceiver));
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.015 * S);
    recoilPivot.add(muzzleBrake);
    brakeGeo.dispose();

    const finGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.088 * S, 0.003 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const ang = (f * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`hmg_brake_rib_${f + 1}`, finGeo, matBarrel);
        fin.position.set(Math.cos(ang) * L.rBarrel * 1.46, Math.sin(ang) * L.rBarrel * 1.46, L.barrelLen + 0.048 * S);
        fin.rotation.z = ang;
        recoilPivot.add(fin);
    }
    finGeo.dispose();

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.115 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', barrelPitchPivot, [0, L.recH * 0.5 + 0.045 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(tripodMeshes, { name: 'col_tripod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_turret_receiver', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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