// Asset: hair_dryer_nozzle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | SubCategory: commercial_product

export const meta = {
    id: 'hair_dryer_nozzle',
    name: 'Hair Dryer Concentrator Nozzle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_attachment', 'magnetic_nozzle'],
    sceneTags: ['ecommerce', 'product', 'hair_dryer', 'nozzle', 'appliance', 'industrial_design', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_copper', options: ['graphite_copper', 'pearl_rose', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleWidth: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.08, step: 0.06 },
        hasDiffuserVanes: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite Copper Pro',
            values: { colorway: 'graphite_copper', accentColor: '', nozzleWidth: 0.90, hasDiffuserVanes: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Precision Slim Nozzle',
            values: { colorway: 'pearl_rose', accentColor: '', nozzleWidth: 0.72, hasDiffuserVanes: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Smoothing Studio',
            values: { colorway: 'obsidian_gold', accentColor: '', nozzleWidth: 1.08, hasDiffuserVanes: true, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ionic Display',
            values: { colorway: 'graphite_copper', accentColor: '#00E5FF', nozzleWidth: 0.84, hasDiffuserVanes: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pearl Rose Open Lip',
            values: { colorway: 'pearl_rose', accentColor: '#FF9E2C', nozzleWidth: 1.02, hasDiffuserVanes: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ionic_hair_dryer', 'hair_diffuser_bowl', 'cordless_hair_straightener', 'salon_charging_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_copper', 'pearl_rose', 'obsidian_gold'], 'graphite_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleWidth = clamp(options.nozzleWidth, 0.72, 1.08, 0.90);
    const hasDiffuserVanes = options.hasDiffuserVanes !== undefined ? Boolean(options.hasDiffuserVanes) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleWidth, hasDiffuserVanes, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        graphite_copper: { shell: '#3E444E', metal: '#C87D55', rubber: '#22262E', cavity: '#161A20', glow: '#00E5FF' },
        pearl_rose: { shell: '#EAE4E2', metal: '#D48A94', rubber: '#32363F', cavity: '#1E222A', glow: '#FF70A6' },
        obsidian_gold: { shell: '#262A32', metal: '#D4A24C', rubber: '#181B22', cavity: '#12151B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const stemH = hasPedestal ? 0.18 * S : 0;
    const rBarrel = 0.23 * S;
    const centerY = hasPedestal ? plinthH + stemH + rBarrel : rBarrel + 0.028 * S;
    const bodyLen = 0.74 * S;
    const rearZ = bodyLen * 0.48;
    const frontZ = bodyLen * 0.52;
    const lipHalfW = nozzleWidth * 0.5 * S;
    const lipHalfH = 0.088 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.62 * S,
        stemH,
        rBarrel,
        rCollar: rBarrel * 1.07,
        centerY,
        bodyLen,
        rearZ,
        frontZ,
        lipHalfW,
        lipHalfH,
        lipW: lipHalfW * 2,
        lipH: lipHalfH * 2,
        hasDiffuserVanes,
        hasPedestal
    });

    const matShell = makeMat('mat_nozzle_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.30,
        metalness: 0.20,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_nozzle_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_nozzle_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matCavity = makeMat('mat_nozzle_cavity', 'secondary_trim', {
        color: pal.cavity,
        roughness: 0.78,
        metalness: 0.06
    });
    const matGlass = makeMat('mat_nozzle_glass', 'glass_clear', {
        color: '#D8EEFA',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_nozzle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nozzle_shell) matByName.mat_nozzle_shell.color.set(p.shell);
        if (matByName.mat_nozzle_metal) matByName.mat_nozzle_metal.color.set(p.metal);
        if (matByName.mat_nozzle_rubber) matByName.mat_nozzle_rubber.color.set(p.rubber);
        if (matByName.mat_nozzle_cavity) matByName.mat_nozzle_cavity.color.set(p.cavity);
        if (matByName.mat_nozzle_glow) {
            matByName.mat_nozzle_glow.color.set(g);
            setDayEmissive(matByName.mat_nozzle_glow, g, 0.35);
            setNightEmissive(matByName.mat_nozzle_glow, g, 1.55);
        }
    });

    const makeSuperEllipse = (rx, ry, power, pts = 24) => {
        const out = [];
        for (let i = 0; i < pts; i++) {
            const a = (i / pts) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / power) * rx;
            const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / power) * ry;
            out.push([x, y]);
        }
        return out;
    };

    const sRear = makeSuperEllipse(L.rBarrel, L.rBarrel, 2.0, 24);
    const sMidRear = makeSuperEllipse(L.rBarrel * 1.08, L.rBarrel * 0.90, 2.25, 24);
    const sMidFront = makeSuperEllipse(L.lipHalfW * 0.86, L.lipHalfH * 1.44, 2.75, 24);
    const sFront = makeSuperEllipse(L.lipHalfW, L.lipHalfH, 3.3, 24);

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'showcase_plinth_trim',
            makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.94, 0.014 * S, 2, 2.5),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.012 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_nozzle_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AERO-FLOW NOZZLE', 32, h * 0.38, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('MAGNETIC 360  |  IONIC CONCENTRATOR', 32, h * 0.72, w - 64);
        }, {
            width: 512,
            height: 160,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const stem = makeMesh(
            'showcase_cradle_stem',
            makeRoundedBox(0.12 * S, L.stemH + 0.06 * S, 0.14 * S, 0.022 * S, 2, 2.5),
            matMetal
        );
        stem.position.set(0, L.plinthH + L.stemH * 0.5 + 0.01 * S, -0.04 * S);
        animGroup.add(stem);

        const cradleYoke = makeMesh(
            'showcase_cradle_yoke',
            makeRoundedBox(0.24 * S, 0.065 * S, 0.22 * S, 0.020 * S, 2, 2.6),
            matRubber
        );
        cradleYoke.position.set(0, L.centerY - L.rBarrel + 0.016 * S, -0.04 * S);
        animGroup.add(cradleYoke);
    }

    const loftPath = [
        [0, L.centerY, -L.rearZ + 0.09 * S],
        [0, L.centerY, -L.rearZ * 0.30],
        [0, L.centerY, L.frontZ * 0.42],
        [0, L.centerY, L.frontZ - 0.03 * S]
    ];
    const nozzleBodyGeo = makeLoftSurface(loftPath, [
        { t: 0.0, profile: sRear, scale: 1.0 },
        { t: 0.30, profile: sMidRear, scale: 1.0 },
        { t: 0.68, profile: sMidFront, scale: 1.0 },
        { t: 1.0, profile: sFront, scale: 1.0 }
    ], {
        tubularSeg: 18,
        radialSeg: 24,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    const nozzleBody = markNamedPart(makeMesh('nozzle_body_loft', nozzleBodyGeo, matShell));
    animGroup.add(nozzleBody);

    const outletRim = markNamedPart(makeMesh(
        'nozzle_outlet_rim',
        makeRoundedBox(L.lipW + 0.024 * S, L.lipH + 0.022 * S, 0.072 * S, 0.028 * S, 3, 2.6),
        matMetal
    ));
    outletRim.position.set(0, L.centerY, L.frontZ - 0.014 * S);
    animGroup.add(outletRim);

    const outletCavity = markNamedPart(makeMesh(
        'nozzle_outlet_cavity',
        makeRecessedPanel(L.lipW * 0.90, L.lipH * 0.78, 0.058 * S, 0.016 * S, 0.042 * S, 0.005 * S),
        matCavity
    ));
    outletCavity.position.set(0, L.centerY, L.frontZ + 0.004 * S);
    animGroup.add(outletCavity);

    const innerNozzleBar = makeMesh(
        'nozzle_inner_splitter',
        makeRoundedBox(L.lipW * 0.80, 0.012 * S, 0.036 * S, 0.003 * S, 2, 2.4),
        matMetal
    );
    innerNozzleBar.position.set(0, L.centerY, L.frontZ + 0.004 * S);
    animGroup.add(innerNozzleBar);

    if (L.hasDiffuserVanes) {
        const vaneGeo = makeRoundedBox(0.014 * S, L.lipH * 0.64, 0.044 * S, 0.004 * S, 2, 2.4);
        for (const [idx, frac] of [-0.28, 0, 0.28].entries()) {
            const vane = makeMesh(`nozzle_airflow_vane_${idx}`, vaneGeo, matMetal);
            vane.position.set(frac * L.lipW, L.centerY, L.frontZ + 0.006 * S);
            animGroup.add(vane);
        }
        vaneGeo.dispose();

        const finGeo = makeRoundedBox(0.032 * S, 0.074 * S, 0.24 * S, 0.012 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const sideFin = makeMesh(`nozzle_cool_touch_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matRubber);
            sideFin.position.set(sx * (L.lipHalfW * 0.88), L.centerY, L.frontZ * 0.50);
            sideFin.rotation.y = sx * 0.24;
            animGroup.add(sideFin);
        }
        finGeo.dispose();
    }

    const seamRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.94, 0],
        [L.rBarrel * 1.045, 0.008 * S],
        [L.rBarrel * 1.045, 0.030 * S],
        [L.rBarrel * 0.94, 0.038 * S],
        [0, 0.038 * S]
    ], 24);
    const frontTrimRing = makeMesh('nozzle_trim_ring_front', seamRingGeo, matMetal);
    frontTrimRing.rotation.x = Math.PI * 0.5;
    frontTrimRing.position.set(0, L.centerY, -L.rearZ + 0.14 * S);
    animGroup.add(frontTrimRing);

    const thermalGlowGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.96, 0],
        [L.rBarrel * 1.032, 0.004 * S],
        [L.rBarrel * 1.032, 0.016 * S],
        [L.rBarrel * 0.96, 0.020 * S],
        [0, 0.020 * S]
    ], 24);
    const thermalRing = makeMesh('nozzle_thermal_ring', thermalGlowGeo, matGlow, false);
    thermalRing.rotation.x = Math.PI * 0.5;
    thermalRing.position.set(0, L.centerY, -L.rearZ + 0.118 * S);
    animGroup.add(thermalRing);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, -L.rearZ + 0.08 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rearCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.88, 0],
        [L.rCollar, 0.018 * S],
        [L.rCollar, 0.088 * S],
        [L.rCollar * 0.94, 0.106 * S],
        [0, 0.106 * S]
    ], 24);
    const rearCollar = markNamedPart(makeMesh('nozzle_rear_collar', rearCollarGeo, matMetal));
    rearCollar.rotation.x = -Math.PI * 0.5;
    rearCollar.position.set(0, 0, 0.022 * S);
    ringPivot.add(rearCollar);

    const rearIntakeCupGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.80, 0],
        [L.rBarrel * 0.82, 0.026 * S],
        [L.rBarrel * 0.72, 0.044 * S],
        [0, 0.044 * S]
    ], 20);
    const rearIntakeCup = makeMesh('nozzle_rear_intake_cup', rearIntakeCupGeo, matCavity);
    rearIntakeCup.rotation.x = -Math.PI * 0.5;
    rearIntakeCup.position.set(0, 0, -0.056 * S);
    ringPivot.add(rearIntakeCup);

    const rearHubGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.30, 0],
        [L.rBarrel * 0.26, 0.024 * S],
        [0, 0.028 * S]
    ], 16);
    const rearHub = makeMesh('nozzle_rear_hub', rearHubGeo, matMetal);
    rearHub.rotation.x = -Math.PI * 0.5;
    rearHub.position.set(0, 0, -0.074 * S);
    ringPivot.add(rearHub);

    const lugGeo = makeRoundedBox(0.052 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4);
    const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rLug = L.rBarrel * 0.86;
        const lug = makeMesh(`nozzle_bayonet_lug_${i}`, lugGeo, matRubber);
        lug.position.set(Math.cos(ang) * rLug, Math.sin(ang) * rLug, -0.072 * S);
        lug.rotation.z = ang;
        ringPivot.add(lug);

        const rPin = L.rCollar * 0.99;
        const pin = makeMesh(`nozzle_collar_pin_${i}`, pinGeo, matShell);
        pin.position.set(Math.cos(ang) * rPin, Math.sin(ang) * rPin, -0.026 * S);
        pin.rotation.z = ang - Math.PI * 0.5;
        ringPivot.add(pin);
    }
    lugGeo.dispose();
    pinGeo.dispose();

    const gripGeo = makeRoundedBox(0.044 * S, 0.14 * S, 0.18 * S, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const grip = makeMesh(`nozzle_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
        grip.position.set(sx * (L.rBarrel * 0.96), L.centerY, -L.rearZ * 0.34);
        animGroup.add(grip);
    }
    gripGeo.dispose();

    const sensorBezel = markNamedPart(makeMesh(
        'nozzle_sensor_bezel',
        makeRecessedPanel(0.13 * S, 0.042 * S, 0.16 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' }),
        matMetal
    ));
    sensorBezel.position.set(0, L.centerY + L.rBarrel - 0.004 * S, -L.rearZ * 0.36);
    animGroup.add(sensorBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY + L.rBarrel + 0.010 * S, -L.rearZ * 0.36], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh(
        'nozzle_core_indicator',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
        matGlow,
        false
    );
    coreGem.scale.set(1.0, 0.55, 1.0);
    corePivot.add(coreGem);

    const coreLensGeo = new THREE.SphereGeometry(0.044 * S, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const coreLens = makeMesh('nozzle_core_lens', coreLensGeo, matGlass, false);
    coreLens.position.set(0, L.centerY + L.rBarrel + 0.006 * S, -L.rearZ * 0.36);
    coreLens.scale.set(1.0, 0.45, 1.2);
    animGroup.add(coreLens);

    const underRestPad = makeMesh(
        'nozzle_under_rest_pad',
        makeRoundedBox(0.18 * S, 0.032 * S, 0.24 * S, 0.012 * S, 2, 2.5),
        matRubber
    );
    underRestPad.position.set(0, L.centerY - L.rBarrel + 0.004 * S, -0.04 * S);
    animGroup.add(underRestPad);

    addSocket('label_anchor', animGroup, [0, L.centerY + L.rBarrel + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pipe_mount', animGroup, [0, L.centerY, -L.rearZ], [0, Math.PI, 0], { provides: 'pipe_port', accepts: ['pipe_port'] });
    addSocket('muzzle_fx', animGroup, [0, L.centerY, L.frontZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_nozzle_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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