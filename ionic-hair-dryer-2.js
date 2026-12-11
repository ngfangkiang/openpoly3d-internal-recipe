// Asset: ionic_hair_dryer | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Features: Sculpted ionic barrel + spinning turbine core + concentrator/diffuser nozzles + charging pedestal

export const meta = {
    id: 'ionic_hair_dryer',
    name: 'Ionic Pro Hair Dryer',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product'],
    sceneTags: ['ecommerce', 'product', 'appliance', 'hair_dryer', 'ionic', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_rose', options: ['ceramic_rose', 'obsidian_gold', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        nozzleStyle: { type: 'select', group: 'structure', default: 'concentrator', options: ['none', 'concentrator', 'diffuser'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ceramic Rose Pro',
            values: { colorway: 'ceramic_rose', accentColor: '', barrelLength: 0.56, nozzleStyle: 'concentrator', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Compact',
            values: { colorway: 'arctic_cobalt', accentColor: '', barrelLength: 0.44, nozzleStyle: 'none', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Salon Diffuser Edition',
            values: { colorway: 'obsidian_gold', accentColor: '', barrelLength: 0.72, nozzleStyle: 'diffuser', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ionic Telemetry',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', barrelLength: 0.60, nozzleStyle: 'concentrator', hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Freestanding Diffuser',
            values: { colorway: 'arctic_cobalt', accentColor: '#FF9E2C', barrelLength: 0.52, nozzleStyle: 'diffuser', hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ceramic_hair_straightener', 'smart_vanity_mirror', 'ultrasonic_facial_steamer', 'salon_styling_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_rose', 'obsidian_gold', 'arctic_cobalt'], 'ceramic_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.44, 0.72, 0.56);
    const nozzleStyle = pick(options.nozzleStyle, ['none', 'concentrator', 'diffuser'], 'concentrator');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, nozzleStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        ceramic_rose: { body: '#E8C5C0', metal: '#D4A24C', grip: '#2D292B', filter: '#4B4548', glow: '#FF8A80' },
        obsidian_gold: { body: '#2E333B', metal: '#D4A24C', grip: '#1D2026', filter: '#3F4652', glow: '#FF9E2C' },
        arctic_cobalt: { body: '#DCE6F2', metal: '#2F6FD6', grip: '#242B36', filter: '#434E5E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        rCradle: 0.128 * S,
        cradleH: 0.11 * S,
        baseY: hasPedestal ? 0.18 * S : 0.0,
        handleH: 0.58 * S,
        rHandleBot: 0.088 * S,
        rHandleMid: 0.074 * S,
        rHandleTop: 0.084 * S,
        barrelL: barrelLength * S,
        rBarrel: 0.145 * S,
        rBarrelRear: 0.132 * S,
        rNozzle: 0.118 * S,
        nozzleL: 0.19 * S,
        rDiffuser: 0.225 * S,
        diffuserL: 0.17 * S
    });

    const barrelY = L.baseY + L.handleH + L.rBarrel * 0.72;
    const zRear = -L.barrelL * 0.44;
    const zFront = L.barrelL * 0.56;

    const matBody = makeMat('mat_dryer_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_dryer_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_dryer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matFilter = makeMat('mat_dryer_filter', 'secondary_trim', {
        color: pal.filter, roughness: 0.50, metalness: 0.36, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_dryer_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_dryer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dryer_body) matByName.mat_dryer_body.color.set(p.body);
        if (matByName.mat_dryer_metal) matByName.mat_dryer_metal.color.set(p.metal);
        if (matByName.mat_dryer_grip) matByName.mat_dryer_grip.color.set(p.grip);
        if (matByName.mat_dryer_filter) matByName.mat_dryer_filter.color.set(p.filter);
        if (matByName.mat_dryer_glow) {
            matByName.mat_dryer_glow.color.set(g);
            setDayEmissive(matByName.mat_dryer_glow, g, 0.35);
            setNightEmissive(matByName.mat_dryer_glow, g, 1.50);
        }
    });

    // ---- 1. Optional Display Pedestal & Spec Plaque ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matGrip
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.10 * S, 0.028 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrim = makeMesh(
            'plinth_top_trim',
            makeRoundedBox(L.plinthW * 0.88, 0.018 * S, L.plinthD * 0.86, 0.010 * S, 2, 2.5),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.018 * S, 0);
        animGroup.add(plinthTrim);

        const cradleCup = markNamedPart(makeMesh(
            'charging_cradle_cup',
            makeLatheProfile([
                [0, 0],
                [L.rCradle * 1.08, 0],
                [L.rCradle * 1.12, 0.025 * S],
                [L.rCradle, L.cradleH],
                [L.rCradle * 0.82, L.cradleH],
                [L.rCradle * 0.78, 0.035 * S],
                [0, 0.035 * S]
            ], 24),
            matBody
        ));
        cradleCup.position.set(0, L.plinthH + 0.020 * S, 0);
        animGroup.add(cradleCup);

        const cradleRing = makeMesh('cradle_charge_ring', new THREE.TorusGeometry(L.rCradle * 0.96, 0.010 * S, 10, 28), matGlow, false);
        cradleRing.rotation.x = Math.PI * 0.5;
        cradleRing.position.set(0, L.plinthH + L.cradleH + 0.018 * S, 0);
        animGroup.add(cradleRing);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_dryer_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('IONIC PRO 2200W', 36, 72, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('BRUSHLESS TURBO · 110K RPM', 36, 122, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Handle, Filter Sleeve, Controls & Cord Boot ----
    const handleFoot = markNamedPart(makeMesh(
        'dryer_handle_foot',
        makeLatheProfile([
            [0, 0],
            [L.rHandleBot * 1.06, 0],
            [L.rHandleBot * 1.08, 0.022 * S],
            [L.rHandleBot * 0.96, 0.042 * S],
            [0, 0.042 * S]
        ], 24),
        matMetal
    ));
    handleFoot.position.set(0, L.baseY, 0);
    animGroup.add(handleFoot);

    const filterSleeve = markNamedPart(makeMesh(
        'dryer_filter_sleeve',
        makeLatheProfile([
            [0, 0],
            [L.rHandleBot * 0.98, 0],
            [L.rHandleBot * 0.98, 0.145 * S],
            [L.rHandleBot * 0.92, 0.165 * S],
            [0, 0.165 * S]
        ], 24),
        matFilter
    ));
    filterSleeve.position.set(0, L.baseY + 0.032 * S, 0);
    animGroup.add(filterSleeve);

    const filterRing = makeMesh('dryer_filter_ring', new THREE.TorusGeometry(L.rHandleBot * 0.96, 0.009 * S, 8, 24), matMetal);
    filterRing.rotation.x = Math.PI * 0.5;
    filterRing.position.set(0, L.baseY + 0.190 * S, 0);
    animGroup.add(filterRing);

    const handleBody = markNamedPart(makeMesh(
        'dryer_handle_body',
        makeLatheProfile([
            [0, 0],
            [L.rHandleBot * 0.92, 0],
            [L.rHandleMid, L.handleH * 0.34],
            [L.rHandleMid * 1.04, L.handleH * 0.62],
            [L.rHandleTop, L.handleH * 0.84],
            [L.rHandleTop * 0.96, L.handleH * 0.88],
            [0, L.handleH * 0.88]
        ], 24),
        matBody
    ));
    handleBody.position.set(0, L.baseY + 0.180 * S, 0);
    animGroup.add(handleBody);

    const gripPad = makeMesh(
        'dryer_handle_grip_pad',
        makeRoundedBox(0.088 * S, 0.24 * S, 0.034 * S, 0.014 * S, 2, 2.5),
        matGrip
    );
    gripPad.position.set(0, L.baseY + 0.36 * S, -L.rHandleMid + 0.004 * S);
    animGroup.add(gripPad);

    const controlBezel = markNamedPart(makeMesh(
        'dryer_control_bezel',
        makeRecessedPanel(0.078 * S, 0.25 * S, 0.034 * S, 0.012 * S, 0.014 * S, 0.006 * S),
        matGrip
    ));
    controlBezel.position.set(0, L.baseY + 0.43 * S, L.rHandleMid - 0.006 * S);
    animGroup.add(controlBezel);

    const coolShotBtn = makeMesh('dryer_cool_shot_btn', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 16), matMetal);
    coolShotBtn.rotation.x = Math.PI * 0.5;
    coolShotBtn.position.set(0, L.baseY + 0.51 * S, L.rHandleMid + 0.005 * S);
    animGroup.add(coolShotBtn);

    const speedSwitch = makeMesh('dryer_speed_switch', makeRoundedBox(0.034 * S, 0.052 * S, 0.026 * S, 0.007 * S, 2, 2.4), matMetal);
    speedSwitch.position.set(0, L.baseY + 0.43 * S, L.rHandleMid + 0.010 * S);
    const heatSwitch = makeMesh('dryer_heat_switch', makeRoundedBox(0.034 * S, 0.052 * S, 0.026 * S, 0.007 * S, 2, 2.4), matMetal);
    heatSwitch.position.set(0, L.baseY + 0.355 * S, L.rHandleMid + 0.010 * S);
    animGroup.add(speedSwitch, heatSwitch);

    const cordBoot = makeMesh(
        'dryer_cord_boot',
        makeTaperedTube([
            [0, L.baseY + 0.052 * S, -L.rHandleBot * 0.72],
            [0, L.baseY + 0.046 * S, -L.rHandleBot * 1.48],
            [0, L.baseY + 0.026 * S, -L.rHandleBot * 2.18],
            [0.05 * S, L.baseY + 0.022 * S, -L.rHandleBot * 2.65]
        ], [0.028 * S, 0.022 * S, 0.015 * S, 0.013 * S], 16, 10, { capEnds: true }),
        matGrip
    );
    animGroup.add(cordBoot);

    const hangLoop = makeMesh('dryer_hang_loop', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 18), matGrip);
    hangLoop.rotation.y = Math.PI * 0.5;
    hangLoop.position.set(0, L.baseY + 0.115 * S, -L.rHandleBot * 1.05);
    animGroup.add(hangLoop);

    // ---- 3. Neck Junction & Sculpted Barrel ----
    const neckCollar = makeMesh(
        'dryer_neck_collar',
        makeRoundedBox(0.165 * S, 0.125 * S, 0.185 * S, 0.038 * S, 3, 2.5),
        matBody
    );
    neckCollar.position.set(0, barrelY - L.rBarrel * 0.78, 0.01 * S);
    const neckTrim = makeMesh(
        'dryer_neck_trim',
        makeRoundedBox(0.178 * S, 0.026 * S, 0.198 * S, 0.010 * S, 2, 2.5),
        matMetal
    );
    neckTrim.position.set(0, barrelY - L.rBarrel * 1.02, 0.01 * S);
    animGroup.add(neckCollar, neckTrim);

    const barrelShell = markNamedPart(makeMesh(
        'dryer_barrel_shell',
        makeLatheProfile([
            [0, zRear],
            [L.rBarrelRear * 0.88, zRear],
            [L.rBarrelRear, zRear + 0.032 * S],
            [L.rBarrel, zRear + L.barrelL * 0.36],
            [L.rBarrel * 0.98, zRear + L.barrelL * 0.72],
            [L.rBarrel * 0.88, zFront - 0.024 * S],
            [L.rNozzle, zFront],
            [0, zFront]
        ], 28),
        matBody
    ));
    barrelShell.rotation.x = Math.PI * 0.5;
    barrelShell.position.set(0, barrelY, 0);
    animGroup.add(barrelShell);

    const frontTrimRing = makeMesh('dryer_front_trim_ring', new THREE.TorusGeometry(L.rNozzle * 0.98, 0.014 * S, 10, 28), matMetal);
    frontTrimRing.position.set(0, barrelY, zFront - 0.004 * S);
    const rearTrimRing = makeMesh('dryer_rear_trim_ring', new THREE.TorusGeometry(L.rBarrelRear * 0.92, 0.014 * S, 10, 28), matMetal);
    rearTrimRing.position.set(0, barrelY, zRear + 0.008 * S);
    animGroup.add(frontTrimRing, rearTrimRing);

    const topSpine = makeMesh(
        'dryer_top_spine',
        makeRoundedBox(0.052 * S, 0.024 * S, L.barrelL * 0.68, 0.009 * S, 2, 2.5),
        matMetal
    );
    topSpine.position.set(0, barrelY + L.rBarrel - 0.004 * S, (zRear + zFront) * 0.5);
    animGroup.add(topSpine);

    const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    for (let i = 0; i < 3; i++) {
        const pip = makeMesh(`dryer_heat_led_${i + 1}`, ledGeo, matGlow, false);
        pip.position.set(0, barrelY + L.rBarrel + 0.008 * S, zRear + L.barrelL * (0.34 + i * 0.14));
        animGroup.add(pip);
    }
    ledGeo.dispose();

    const oledHousing = markNamedPart(makeMesh(
        'dryer_oled_housing',
        makeRoundedBox(0.095 * S, 0.058 * S, 0.026 * S, 0.008 * S, 2, 2.5),
        matGrip
    ));
    oledHousing.position.set(0, barrelY + L.rBarrel * 0.24, zRear - 0.006 * S);
    const oledGlass = makeMesh('dryer_oled_glass', makeRoundedBox(0.082 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.2), matGlass, false);
    oledGlass.position.set(0, barrelY + L.rBarrel * 0.24, zRear - 0.022 * S);
    animGroup.add(oledHousing, oledGlass);

    const matOled = makeCanvasDecal('mat_dryer_oled', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.fillText('65°C', 28, 92, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ION · III', 32, 138, w - 64);
    }, {
        width: 256, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dryer_oled_screen', oledHousing, matOled, [0.078 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearIntakeCap = markNamedPart(makeMesh(
        'dryer_rear_intake_cap',
        makeLatheProfile([
            [0, 0],
            [L.rBarrelRear * 0.84, 0],
            [L.rBarrelRear * 0.84, 0.020 * S],
            [0, 0.020 * S]
        ], 24),
        matFilter
    ));
    rearIntakeCap.rotation.x = Math.PI * 0.5;
    rearIntakeCap.position.set(0, barrelY, zRear - 0.012 * S);
    animGroup.add(rearIntakeCap);

    const matGrille = makeCanvasDecal('mat_dryer_rear_grille', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#6D7788';
        ctx2d.lineWidth = 6;
        for (const frac of [0.18, 0.30, 0.42]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.10, cy + Math.sin(ang) * h * 0.10);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.46, cy + Math.sin(ang) * h * 0.46);
            ctx2d.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.25 });
    mountSurfaceDecal('dryer_rear_grille_decal', rearIntakeCap, matGrille, [L.rBarrelRear * 1.48, L.rBarrelRear * 1.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const sideBadge = makeMesh(
            `dryer_side_badge_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.044 * S, 0.14 * S, 0.006 * S, 2, 2.5),
            matMetal
        );
        sideBadge.position.set(sx * (L.rBarrel - 0.004 * S), barrelY, (zRear + zFront) * 0.5);
        animGroup.add(sideBadge);
    }

    // ---- 4. Front Baffle, Spinning Ionic Turbine Core & Glow Ring ----
    const frontBaffle = makeMesh(
        'dryer_front_baffle',
        makeLatheProfile([
            [0, 0],
            [L.rNozzle * 0.88, 0],
            [L.rNozzle * 0.88, 0.018 * S],
            [0, 0.018 * S]
        ], 24),
        matGrip
    );
    frontBaffle.rotation.x = Math.PI * 0.5;
    frontBaffle.position.set(0, barrelY, zFront - 0.016 * S);
    animGroup.add(frontBaffle);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, barrelY, zFront + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 96, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const turbineHub = makeMesh('dryer_turbine_hub', new THREE.SphereGeometry(0.032 * S, 14, 10), matGlow, false);
    corePivot.add(turbineHub);
    const bladeGeo = makeRoundedBox(0.022 * S, L.rNozzle * 0.72, 0.008 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const blade = makeMesh(`dryer_turbine_blade_${i + 1}`, bladeGeo, matMetal);
        blade.position.set(Math.cos(ang) * (L.rNozzle * 0.36), Math.sin(ang) * (L.rNozzle * 0.36), 0);
        blade.rotation.set(0, 0.28, ang + Math.PI * 0.5);
        corePivot.add(blade);
    }
    bladeGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, barrelY, zFront + 0.010 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ionicRing = makeMesh('dryer_ionic_ring', new THREE.TorusGeometry(L.rNozzle * 0.76, 0.010 * S, 10, 28), matGlow, false);
    ringPivot.add(ionicRing);

    // ---- 5. Modular Magnetic Nozzle Attachments ----
    if (nozzleStyle === 'concentrator') {
        const concBody = markNamedPart(makeMesh(
            'nozzle_concentrator_body',
            makeLoftSurface(
                [[0, 0, 0], [0, 0, L.nozzleL * 0.45], [0, 0, L.nozzleL]],
                [
                    { t: 0.0, profile: 'circle', scaleX: L.rNozzle * 0.96, scaleY: L.rNozzle * 0.96 },
                    { t: 0.48, profile: 'circle', scaleX: L.rNozzle * 0.56, scaleY: L.rNozzle * 1.18 },
                    { t: 1.0, profile: 'circle', scaleX: L.rNozzle * 0.24, scaleY: L.rNozzle * 1.30 }
                ],
                { tubularSeg: 14, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
            ),
            matGrip
        ));
        concBody.position.set(0, barrelY, zFront - 0.012 * S);
        animGroup.add(concBody);

        const concSlit = makeMesh(
            'nozzle_concentrator_slit',
            makeRoundedBox(L.rNozzle * 0.32, L.rNozzle * 2.26, 0.018 * S, 0.006 * S, 2, 2.4),
            matFilter
        );
        concSlit.position.set(0, barrelY, zFront + L.nozzleL - 0.016 * S);
        const concCollar = makeMesh('nozzle_concentrator_collar', new THREE.TorusGeometry(L.rNozzle * 0.96, 0.012 * S, 8, 24), matMetal);
        concCollar.position.set(0, barrelY, zFront + 0.006 * S);
        animGroup.add(concSlit, concCollar);
    } else if (nozzleStyle === 'diffuser') {
        const diffBowl = markNamedPart(makeMesh(
            'nozzle_diffuser_bowl',
            makeLatheProfile([
                [0, 0],
                [L.rNozzle * 0.94, 0],
                [L.rNozzle * 0.98, 0.036 * S],
                [L.rDiffuser * 0.88, L.diffuserL * 0.58],
                [L.rDiffuser, L.diffuserL],
                [L.rDiffuser * 0.88, L.diffuserL],
                [L.rDiffuser * 0.78, L.diffuserL * 0.62],
                [0, L.diffuserL * 0.62]
            ], 28),
            matGrip
        ));
        diffBowl.rotation.x = Math.PI * 0.5;
        diffBowl.position.set(0, barrelY, zFront - 0.014 * S);
        animGroup.add(diffBowl);

        const diffRim = makeMesh('nozzle_diffuser_rim', new THREE.TorusGeometry(L.rDiffuser * 0.95, 0.012 * S, 10, 28), matMetal);
        diffRim.position.set(0, barrelY, zFront + L.diffuserL - 0.014 * S);
        animGroup.add(diffRim);

        const prongGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.014 * S, 0.055 * S],
            [0.008 * S, 0.088 * S],
            [0, 0.094 * S]
        ], 10);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const prong = makeMesh(`diffuser_prong_outer_${i + 1}`, prongGeo, matBody);
            prong.rotation.x = Math.PI * 0.5;
            prong.position.set(
                Math.cos(ang) * (L.rDiffuser * 0.64),
                barrelY + Math.sin(ang) * (L.rDiffuser * 0.64),
                zFront + L.diffuserL * 0.56
            );
            animGroup.add(prong);
        }
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const prong = makeMesh(`diffuser_prong_inner_${i + 1}`, prongGeo, matMetal);
            prong.rotation.x = Math.PI * 0.5;
            prong.position.set(
                Math.cos(ang) * (L.rDiffuser * 0.28),
                barrelY + Math.sin(ang) * (L.rDiffuser * 0.28),
                zFront + L.diffuserL * 0.56
            );
            animGroup.add(prong);
        }
        prongGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, barrelY + L.rBarrel + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_dryer_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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