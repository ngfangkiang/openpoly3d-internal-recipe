// Asset: ionic_hair_blower | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Shading: hybrid
// Commercial salon ionic hair blower with magnetic concentrator/diffuser nozzles, spinning rear turbine, and charging plinth.

export const meta = {
    id: 'ionic_hair_blower',
    name: 'Ionic Hair Blower',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'magnetic_nozzle'],
    sceneTags: ['ecommerce', 'product', 'hair_blower', 'hair_dryer', 'salon', 'appliance', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_rose', options: ['pearl_rose', 'obsidian_gold', 'ceramic_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        nozzleStyle: { type: 'select', group: 'structure', default: 'concentrator', options: ['none', 'concentrator', 'diffuser'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pearl Rose Studio',
            values: { colorway: 'pearl_rose', accentColor: '', barrelLength: 0.56, nozzleStyle: 'concentrator', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travel Mini',
            values: { colorway: 'ceramic_mint', accentColor: '', barrelLength: 0.44, nozzleStyle: 'none', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Pro Diffuser Edition',
            values: { colorway: 'obsidian_gold', accentColor: '', barrelLength: 0.68, nozzleStyle: 'diffuser', hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ionic Boost Active',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', barrelLength: 0.52, nozzleStyle: 'concentrator', hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Salon Diffuser Handheld',
            values: { colorway: 'ceramic_mint', accentColor: '#FF9E2C', barrelLength: 0.60, nozzleStyle: 'diffuser', hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ceramic_hair_straightener', 'cordless_curling_wand', 'vanity_ring_mirror', 'ultrasonic_facial_steamer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_rose', 'obsidian_gold', 'ceramic_mint'], 'pearl_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.44, 0.68, 0.56);
    const nozzleStyle = pick(options.nozzleStyle, ['none', 'concentrator', 'diffuser'], 'concentrator');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, nozzleStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        pearl_rose: { body: '#F2DCE0', metal: '#D4A276', grip: '#343A46', nozzle: '#2B303A', glow: '#FF4F8B' },
        obsidian_gold: { body: '#2C323D', metal: '#D4A24C', grip: '#1D2129', nozzle: '#232832', glow: '#00E5FF' },
        ceramic_mint: { body: '#D9EFE8', metal: '#B8C4D0', grip: '#2D3A40', nozzle: '#263238', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const baseY = hasPedestal ? plinthH + 0.014 * S : 0;
    const handleH = 0.58 * S;
    const barrelY = baseY + handleH + 0.09 * S;
    const barrelL = barrelLength * S;
    const barrelZ = 0.02 * S;
    const handleZ = barrelZ - 0.05 * S;

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH,
        plinthD: 0.54 * S,
        baseY,
        handleH,
        handleZ,
        rHandleBase: 0.088 * S,
        rHandleWaist: 0.068 * S,
        rHandleTop: 0.080 * S,
        barrelY,
        barrelZ,
        barrelL,
        rRear: 0.142 * S,
        rMid: 0.162 * S,
        rFront: 0.130 * S,
        rNozzleInner: 0.104 * S
    });

    const matBody = makeMat('mat_blower_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_blower_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_blower_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matNozzle = makeMat('mat_blower_nozzle', 'secondary_trim', {
        color: pal.nozzle, roughness: 0.72, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matDark = makeMat('mat_blower_cavity', 'secondary_trim', {
        color: '#171A21', roughness: 0.86, metalness: 0.04
    });
    const matGlass = makeMat('mat_blower_glass', 'glass_clear', {
        color: '#AEE6FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_blower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blower_body) matByName.mat_blower_body.color.set(p.body);
        if (matByName.mat_blower_metal) matByName.mat_blower_metal.color.set(p.metal);
        if (matByName.mat_blower_grip) matByName.mat_blower_grip.color.set(p.grip);
        if (matByName.mat_blower_nozzle) matByName.mat_blower_nozzle.color.set(p.nozzle);
        if (matByName.mat_blower_glow) {
            matByName.mat_blower_glow.color.set(g);
            setDayEmissive(matByName.mat_blower_glow, g, 0.38);
            setNightEmissive(matByName.mat_blower_glow, g, 1.55);
        }
    });

    const latheSegs = lodSeg(24, 14);
    const sm = roleProfile.smoothness;

    // 1. Optional Charging / Display Pedestal & Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'blower_charging_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, 2.6),
            matGrip
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.10 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, sm);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.38, 0.011 * S, sz * L.plinthD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleGeo = makeLatheProfile([
            [0, 0],
            [0.142 * S, 0],
            [0.146 * S, 0.016 * S],
            [0.126 * S, 0.044 * S],
            [0.100 * S, 0.044 * S],
            [0.094 * S, 0.018 * S],
            [0, 0.018 * S]
        ], latheSegs);
        const cradle = markNamedPart(makeMesh('blower_dock_cradle', cradleGeo, matMetal));
        cradle.position.set(0, L.plinthH - 0.006 * S, L.handleZ);
        animGroup.add(cradle);

        const plaqueBezel = markNamedPart(makeMesh(
            'blower_spec_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_blower_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('IONIC PRO 2200W', 32, 68, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(32, 92, 165, 16);
            ctx2d.fillStyle = '#9AA6B8';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('110K RPM', 225, 110, 240);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('blower_spec_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Sculpted Ergonomic Handle, Filter Base Cap, Power Cord Boot & Switches
    const handleBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBase * 0.94, 0],
        [L.rHandleBase * 1.02, 0.016 * S],
        [L.rHandleBase * 1.00, 0.064 * S],
        [L.rHandleBase * 0.88, 0.078 * S],
        [0, 0.078 * S]
    ], latheSegs);
    const handleBase = markNamedPart(makeMesh('blower_handle_base_cap', handleBaseGeo, matNozzle));
    handleBase.position.set(0, L.baseY, L.handleZ);
    animGroup.add(handleBase);

    const baseTrimRing = makeMesh(
        'blower_handle_base_ring',
        new THREE.TorusGeometry(L.rHandleBase * 0.99, 0.011 * S, 8, latheSegs),
        matMetal
    );
    baseTrimRing.rotation.x = Math.PI * 0.5;
    baseTrimRing.position.set(0, L.baseY + 0.066 * S, L.handleZ);
    animGroup.add(baseTrimRing);

    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBase * 0.88, 0],
        [L.rHandleBase * 0.84, 0.08 * S],
        [L.rHandleWaist, 0.28 * S],
        [L.rHandleTop * 0.96, 0.48 * S],
        [L.rHandleTop * 1.12, 0.56 * S],
        [0, 0.56 * S]
    ], latheSegs);
    const handleMesh = markNamedPart(makeMesh('blower_handle_grip', handleGeo, matBody));
    handleMesh.position.set(0, L.baseY + 0.062 * S, L.handleZ);
    animGroup.add(handleMesh);

    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleTop * 1.18, 0],
        [L.rHandleTop * 1.24, 0.025 * S],
        [L.rHandleTop * 1.16, 0.055 * S],
        [0, 0.055 * S]
    ], latheSegs);
    const neckCollar = makeMesh('blower_neck_collar', neckCollarGeo, matMetal);
    neckCollar.position.set(0, L.barrelY - L.rMid * 0.95, L.handleZ);
    animGroup.add(neckCollar);

    const cordBootGeo = makeTaperedTube([
        [0, L.baseY + 0.042 * S, L.handleZ - L.rHandleBase * 0.72],
        [0, L.baseY + 0.036 * S, L.handleZ - L.rHandleBase - 0.065 * S],
        [0, L.baseY + 0.020 * S, L.handleZ - L.rHandleBase - 0.135 * S]
    ], [0.028 * S, 0.021 * S, 0.014 * S], 10, 10, { capEnds: true });
    const cordBoot = markNamedPart(makeMesh('blower_cord_strain_boot', cordBootGeo, matGrip));
    animGroup.add(cordBoot);

    const switchPlate = markNamedPart(makeMesh(
        'blower_control_bezel',
        makeRoundedBox(0.066 * S, 0.25 * S, 0.036 * S, 0.014 * S, 2, 2.5),
        matGrip
    ));
    switchPlate.position.set(0, L.baseY + 0.31 * S, L.handleZ + L.rHandleWaist - 0.004 * S);
    animGroup.add(switchPlate);

    const speedSwitch = makeMesh(
        'blower_speed_slider',
        makeRoundedBox(0.034 * S, 0.052 * S, 0.028 * S, 0.009 * S, 2, 2.4),
        matMetal
    );
    speedSwitch.position.set(0, L.baseY + 0.245 * S, L.handleZ + L.rHandleWaist + 0.012 * S);

    const heatSwitch = makeMesh(
        'blower_heat_rocker',
        makeRoundedBox(0.034 * S, 0.052 * S, 0.028 * S, 0.009 * S, 2, 2.4),
        matMetal
    );
    heatSwitch.position.set(0, L.baseY + 0.345 * S, L.handleZ + L.rHandleWaist + 0.012 * S);

    const coolBtnGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const coolBtn = markNamedPart(makeMesh('blower_cool_shot_button', coolBtnGeo, matGlass));
    coolBtn.rotation.x = Math.PI * 0.5;
    coolBtn.position.set(0, L.baseY + 0.455 * S, L.handleZ + L.rHandleTop * 0.92);
    animGroup.add(speedSwitch, heatSwitch, coolBtn);

    const ledPipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const pip = makeMesh(`blower_heat_led_${i + 1}`, ledPipGeo, matGlow, false);
        pip.position.set(0.022 * S, L.baseY + (0.285 + i * 0.026) * S, L.handleZ + L.rHandleWaist + 0.014 * S);
        animGroup.add(pip);
    }
    ledPipGeo.dispose();

    // 3. Main Aerodynamic Barrel Shell (Aligned along Z via rotation.x = +PI/2)
    const halfB = L.barrelL * 0.5;
    const barrelGeo = makeLatheProfile([
        [0, -halfB + 0.048 * S],
        [L.rRear * 0.80, -halfB + 0.048 * S],
        [L.rRear * 0.84, -halfB],
        [L.rRear, -halfB + 0.018 * S],
        [L.rMid, -halfB * 0.12],
        [L.rMid * 0.98, halfB * 0.34],
        [L.rFront, halfB - 0.016 * S],
        [L.rFront * 0.92, halfB],
        [L.rNozzleInner, halfB],
        [L.rNozzleInner * 0.92, halfB - 0.095 * S],
        [0, halfB - 0.095 * S]
    ], latheSegs);
    const barrelMesh = markNamedPart(makeMesh('blower_main_barrel', barrelGeo, matBody));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelZ);
    animGroup.add(barrelMesh);

    const frontBezel = markNamedPart(makeMesh(
        'blower_front_magnetic_ring',
        new THREE.TorusGeometry(L.rFront * 0.95, 0.015 * S, 10, latheSegs),
        matMetal
    ));
    frontBezel.position.set(0, L.barrelY, L.barrelZ + halfB - 0.004 * S);

    const rearBezel = markNamedPart(makeMesh(
        'blower_rear_intake_ring',
        new THREE.TorusGeometry(L.rRear * 0.94, 0.016 * S, 10, latheSegs),
        matMetal
    ));
    rearBezel.position.set(0, L.barrelY, L.barrelZ - halfB + 0.006 * S);

    const topCrest = markNamedPart(makeMesh(
        'blower_dorsal_chrome_crest',
        makeRoundedBox(0.056 * S, 0.030 * S, L.barrelL * 0.62, 0.012 * S, 2, 2.5),
        matMetal
    ));
    topCrest.position.set(0, L.barrelY + L.rMid - 0.004 * S, L.barrelZ - 0.01 * S);
    animGroup.add(frontBezel, rearBezel, topCrest);

    const matBrandDecal = makeCanvasDecal('mat_blower_brand_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ION', w * 0.5, h * 0.58, w * 0.72);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const badgeGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.010 * S], [0.048 * S, 0.020 * S], [0, 0.020 * S]
    ], 18);
    for (const sx of [-1, 1]) {
        const badge = makeMesh(`blower_side_medallion_${sx > 0 ? 'l' : 'r'}`, badgeGeo, matMetal);
        badge.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        badge.position.set(sx * (L.rMid - 0.006 * S), L.barrelY, L.barrelZ - 0.02 * S);
        animGroup.add(badge);
        mountSurfaceDecal(`blower_brand_decal_${sx > 0 ? 'l' : 'r'}`, badge, matBrandDecal, [0.082 * S, 0.082 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    badgeGeo.dispose();

    // 4. Front Ionic Emitter Ring (ring_1_pivot) & Stator Vanes
    const frontCavityZ = L.barrelZ + halfB - 0.046 * S;
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.barrelY, frontCavityZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ionicRing = makeMesh(
        'blower_front_ionic_ring',
        new THREE.TorusGeometry(L.rNozzleInner * 0.78, 0.011 * S, 8, latheSegs),
        matGlow, false
    );
    const ionicConeGeo = makeLatheProfile([
        [0, -0.025 * S], [0.026 * S, -0.025 * S], [0.022 * S, 0.015 * S], [0.008 * S, 0.036 * S], [0, 0.040 * S]
    ], 14);
    const ionicCone = makeMesh('blower_ionic_emitter_tip', ionicConeGeo, matGlow, false);
    ionicCone.rotation.x = Math.PI * 0.5;
    ringPivot.add(ionicRing, ionicCone);

    const vaneGeo = makeRoundedBox(L.rNozzleInner * 0.88, 0.012 * S, 0.042 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vane = makeMesh(`blower_front_stator_vane_${i + 1}`, vaneGeo, matDark);
        vane.position.set(Math.cos(ang) * L.rNozzleInner * 0.42, L.barrelY + Math.sin(ang) * L.rNozzleInner * 0.42, frontCavityZ - 0.018 * S);
        vane.rotation.z = ang;
        animGroup.add(vane);
    }
    vaneGeo.dispose();

    // 5. Rear Turbine Impeller (core_pivot) & Protective Intake Grille
    const rearFaceZ = L.barrelZ - halfB;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, rearFaceZ + 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.018 * S], [0.034 * S, -0.018 * S], [0.030 * S, 0.016 * S], [0, 0.022 * S]
    ], 14);
    const impellerHub = makeMesh('blower_turbine_hub', hubGeo, matMetal);
    impellerHub.rotation.x = -Math.PI * 0.5;
    corePivot.add(impellerHub);

    const bladeGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.009 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const blade = makeMesh(`blower_turbine_blade_${i + 1}`, bladeGeo, matNozzle);
        blade.position.set(Math.cos(ang) * 0.062 * S, Math.sin(ang) * 0.062 * S, 0);
        blade.rotation.set(0.32, 0, ang);
        corePivot.add(blade);
    }
    bladeGeo.dispose();

    const grilleZ = rearFaceZ - 0.006 * S;
    const grilleInnerRing = makeMesh(
        'blower_rear_grille_inner_ring',
        new THREE.TorusGeometry(L.rRear * 0.48, 0.007 * S, 6, latheSegs),
        matMetal
    );
    grilleInnerRing.position.set(0, L.barrelY, grilleZ);

    const grilleBarGeo = makeRoundedBox(L.rRear * 1.72, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const grilleBarH = makeMesh('blower_rear_grille_bar_h', grilleBarGeo, matMetal);
    grilleBarH.position.set(0, L.barrelY, grilleZ);
    const grilleBarV = makeMesh('blower_rear_grille_bar_v', grilleBarGeo, matMetal);
    grilleBarV.position.set(0, L.barrelY, grilleZ - 0.007 * S);
    grilleBarV.rotation.z = Math.PI * 0.5;
    animGroup.add(grilleInnerRing, grilleBarH, grilleBarV);
    grilleBarGeo.dispose();

    // 6. Magnetic Front Nozzle Attachments (Concentrator / Diffuser / None)
    let muzzleTipZ = L.barrelZ + halfB + 0.02 * S;
    if (nozzleStyle !== 'none') {
        const coupleZ = L.barrelZ + halfB - 0.014 * S;
        const coupleGeo = makeLatheProfile([
            [0, 0],
            [L.rFront * 0.90, 0],
            [L.rFront * 0.94, 0.012 * S],
            [L.rFront * 0.92, 0.044 * S],
            [L.rNozzleInner * 0.90, 0.044 * S],
            [0, 0.044 * S]
        ], latheSegs);
        const coupleMesh = markNamedPart(makeMesh('blower_magnetic_coupler', coupleGeo, matMetal));
        coupleMesh.rotation.x = Math.PI * 0.5;
        coupleMesh.position.set(0, L.barrelY, coupleZ);
        animGroup.add(coupleMesh);

        if (nozzleStyle === 'concentrator') {
            const concLen = 0.17 * S;
            const concGeo = makeLoftSurface(
                [
                    [0, L.barrelY, coupleZ + 0.032 * S],
                    [0, L.barrelY, coupleZ + 0.032 * S + concLen * 0.5],
                    [0, L.barrelY, coupleZ + 0.032 * S + concLen]
                ],
                [
                    { t: 0, profile: 'circle', scaleX: L.rFront * 0.90, scaleY: L.rFront * 0.90 },
                    { t: 0.5, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.148 * S },
                    { t: 1, profile: 'circle', scaleX: 0.038 * S, scaleY: 0.168 * S }
                ],
                { tubularSeg: 14, radialSeg: latheSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
            );
            const concMesh = markNamedPart(makeMesh('blower_concentrator_nozzle', concGeo, matNozzle));

            const slitMesh = makeMesh(
                'blower_concentrator_air_slit',
                makeRoundedBox(0.036 * S, 0.27 * S, 0.024 * S, 0.008 * S, 2, 2.2),
                matDark
            );
            slitMesh.position.set(0, L.barrelY, coupleZ + 0.032 * S + concLen - 0.004 * S);
            animGroup.add(concMesh, slitMesh);
            muzzleTipZ = coupleZ + 0.032 * S + concLen + 0.015 * S;
        } else if (nozzleStyle === 'diffuser') {
            const diffLen = 0.165 * S;
            const diffStartZ = coupleZ + 0.032 * S;
            const diffGeo = makeLatheProfile([
                [0, 0],
                [L.rFront * 0.90, 0],
                [L.rFront * 1.48, diffLen * 0.58],
                [0.232 * S, diffLen],
                [0.214 * S, diffLen],
                [0.195 * S, diffLen * 0.42],
                [0, diffLen * 0.42]
            ], latheSegs);
            const diffMesh = markNamedPart(makeMesh('blower_diffuser_bowl', diffGeo, matNozzle));
            diffMesh.rotation.x = Math.PI * 0.5;
            diffMesh.position.set(0, L.barrelY, diffStartZ);
            animGroup.add(diffMesh);

            const prongGeo = makeLatheProfile([
                [0, 0], [0.016 * S, 0], [0.012 * S, 0.072 * S], [0.006 * S, 0.088 * S], [0, 0.092 * S]
            ], 10);
            for (let i = 0; i < 8; i++) {
                const ang = (i * Math.PI * 2) / 8;
                const prong = makeMesh(`blower_diffuser_prong_outer_${i + 1}`, prongGeo, matNozzle);
                prong.rotation.x = Math.PI * 0.5;
                prong.position.set(Math.cos(ang) * 0.155 * S, L.barrelY + Math.sin(ang) * 0.155 * S, diffStartZ + diffLen * 0.52);
                animGroup.add(prong);
            }
            for (let i = 0; i < 4; i++) {
                const ang = (i * Math.PI * 2) / 4 + Math.PI * 0.25;
                const prong = makeMesh(`blower_diffuser_prong_inner_${i + 1}`, prongGeo, matMetal);
                prong.rotation.x = Math.PI * 0.5;
                prong.position.set(Math.cos(ang) * 0.078 * S, L.barrelY + Math.sin(ang) * 0.078 * S, diffStartZ + diffLen * 0.42);
                animGroup.add(prong);
            }
            prongGeo.dispose();
            muzzleTipZ = diffStartZ + diffLen + 0.055 * S;
        }
    }

    // 7. Standard Sockets & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, L.barrelY + L.rMid + 0.14 * S, L.barrelZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, muzzleTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_hair_blower_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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