// Asset: ionic_hair_dryer | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial showcase ionic hair dryer with air-multiplier core, interchangeable magnetic nozzles, and vanity stand.

export const meta = {
    id: 'ionic_hair_dryer',
    name: 'Ionic Hair Dryer',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'magnetic_nozzle'],
    sceneTags: ['ecommerce', 'product', 'appliance', 'hair_dryer', 'ionic', 'minimal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fuchsia_iron', options: ['fuchsia_iron', 'ceramic_gold', 'midnight_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        nozzleStyle: { type: 'select', group: 'structure', default: 'concentrator', options: ['concentrator', 'diffuser', 'none'] },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fuchsia Iron Studio', values: { colorway: 'fuchsia_iron', accentColor: '', barrelLength: 0.34, nozzleStyle: 'concentrator', hasStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travel Dryer', values: { colorway: 'ceramic_gold', accentColor: '', barrelLength: 0.26, nozzleStyle: 'none', hasStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Diffuser Edition', values: { colorway: 'midnight_blue', accentColor: '', barrelLength: 0.42, nozzleStyle: 'diffuser', hasStand: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ionic Plasma Night', values: { colorway: 'fuchsia_iron', accentColor: '#00E5FF', barrelLength: 0.38, nozzleStyle: 'concentrator', hasStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceramic Diffuser Solo', values: { colorway: 'ceramic_gold', accentColor: '#FF9E2C', barrelLength: 0.30, nozzleStyle: 'diffuser', hasStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['smart_espresso_maker', 'wireless_anc_headphones', 'sonic_electric_toothbrush', 'minimal_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fuchsia_iron', 'ceramic_gold', 'midnight_blue'], 'fuchsia_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.42, 0.34);
    const nozzleStyle = pick(options.nozzleStyle, ['concentrator', 'diffuser', 'none'], 'concentrator');
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, nozzleStyle, hasStand, nightMode, scale: S });

    const PALETTES = {
        fuchsia_iron: { body: '#5A616C', trim: '#D6286C', metal: '#C6CED8', grip: '#2B3038', glow: '#00E5FF' },
        ceramic_gold: { body: '#F2ECE4', trim: '#D4A24C', metal: '#D8C39E', grip: '#3A342E', glow: '#FF9E2C' },
        midnight_blue: { body: '#23344D', trim: '#C88D55', metal: '#B8C4D0', grip: '#1D222B', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.fuchsia_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseLift = hasStand ? 0.14 * S : 0.0;
    const handleH = 0.56 * S;
    const rBarrel = 0.135 * S;
    const barrelL = barrelLength * S;
    const barrelHalfL = barrelL * 0.5;
    const barrelY = baseLift + handleH + rBarrel * 0.78;
    const barrelZ = 0.02 * S;

    const L = strictLayout({
        S,
        baseLift,
        plinthW: 0.56 * S,
        plinthH: 0.11 * S,
        plinthD: 0.44 * S,
        handleH,
        rHandleTop: 0.056 * S,
        rHandleBot: 0.064 * S,
        rBarrel,
        rFrontInner: 0.088 * S,
        rRearInner: 0.094 * S,
        barrelL,
        barrelHalfL,
        barrelY,
        barrelZ,
        nozzleTipZ: nozzleStyle === 'concentrator' ? 0.18 * S : (nozzleStyle === 'diffuser' ? 0.21 * S : 0.02 * S)
    });

    const matBody = makeMat('mat_dryer_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.24, hdrClearcoat: 0.58, hdrMetalness: 0.68
    });
    const matTrim = makeMat('mat_dryer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.42, hdrClearcoat: 0.72, hdrMetalness: 0.82
    });
    const matMetal = makeMat('mat_dryer_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_dryer_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matDark = makeMat('mat_dryer_dark', 'secondary_trim', {
        color: '#1E222A', roughness: 0.68, metalness: 0.08
    });
    const matGlass = makeMat('mat_dryer_glass', 'glass_clear', {
        color: '#DCEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_dryer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fuchsia_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dryer_body) matByName.mat_dryer_body.color.set(p.body);
        if (matByName.mat_dryer_trim) matByName.mat_dryer_trim.color.set(p.trim);
        if (matByName.mat_dryer_metal) matByName.mat_dryer_metal.color.set(p.metal);
        if (matByName.mat_dryer_grip) matByName.mat_dryer_grip.color.set(p.grip);
        if (matByName.mat_dryer_glow) {
            matByName.mat_dryer_glow.color.set(g);
            setDayEmissive(matByName.mat_dryer_glow, g, 0.40);
            setNightEmissive(matByName.mat_dryer_glow, g, 1.55);
        }
    });

    const segRadial = lodSeg(24, 16);

    // 1. Primary Sculpted Air-Multiplier Barrel (Watertight recessed front duct & rear telemetry bay)
    const barrelProfile = [
        [0, -L.barrelHalfL + 0.042 * S],
        [L.rRearInner, -L.barrelHalfL + 0.042 * S],
        [L.rRearInner, -L.barrelHalfL],
        [L.rBarrel - 0.022 * S, -L.barrelHalfL],
        [L.rBarrel - 0.004 * S, -L.barrelHalfL + 0.014 * S],
        [L.rBarrel, -L.barrelHalfL + 0.036 * S],
        [L.rBarrel, L.barrelHalfL - 0.032 * S],
        [L.rBarrel - 0.005 * S, L.barrelHalfL - 0.012 * S],
        [L.rBarrel - 0.018 * S, L.barrelHalfL],
        [L.rFrontInner, L.barrelHalfL],
        [L.rFrontInner, L.barrelHalfL - 0.105 * S],
        [0, L.barrelHalfL - 0.105 * S]
    ];
    const barrelMesh = markNamedPart(makeMesh('dryer_barrel_shell', makeLatheProfile(barrelProfile, segRadial), matBody));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelZ);
    animGroup.add(barrelMesh);

    const frontRingGeo = new THREE.TorusGeometry((L.rBarrel + L.rFrontInner) * 0.49, 0.014 * S, 10, segRadial);
    const frontRing = markNamedPart(makeMesh('dryer_front_coupling_ring', frontRingGeo, matMetal));
    frontRing.position.set(0, L.barrelY, L.barrelZ + L.barrelHalfL - 0.002 * S);
    animGroup.add(frontRing);
    frontRingGeo.dispose();

    const rearRingGeo = new THREE.TorusGeometry((L.rBarrel + L.rRearInner) * 0.49, 0.015 * S, 10, segRadial);
    const rearRing = markNamedPart(makeMesh('dryer_rear_crown_ring', rearRingGeo, matTrim));
    rearRing.position.set(0, L.barrelY, L.barrelZ - L.barrelHalfL + 0.002 * S);
    animGroup.add(rearRing);
    rearRingGeo.dispose();

    // Dorsal spine & side badges for top-down and 3/4 silhouette interest
    const dorsalSpine = makeMesh('dryer_dorsal_spine', makeRoundedBox(0.036 * S, 0.016 * S, L.barrelL * 0.72, 0.006 * S, 2, roleProfile.smoothness), matMetal);
    dorsalSpine.position.set(0, L.barrelY + L.rBarrel + 0.002 * S, L.barrelZ);
    animGroup.add(dorsalSpine);

    const sideBadgeGeo = makeRoundedBox(0.016 * S, 0.034 * S, L.barrelL * 0.44, 0.005 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const badge = makeMesh(`dryer_side_badge_${sx > 0 ? 'l' : 'r'}`, sideBadgeGeo, matTrim);
        badge.position.set(sx * (L.rBarrel + 0.001 * S), L.barrelY, L.barrelZ);
        animGroup.add(badge);
    }
    sideBadgeGeo.dispose();

    // 2. Front Air-Multiplier Ionic Turbine Core (core_pivot with idleMotion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.barrelZ + L.barrelHalfL - 0.055 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const statorProfile = [
        [0, -0.05 * S],
        [0.036 * S, -0.05 * S],
        [0.038 * S, -0.01 * S],
        [0.024 * S, 0.025 * S],
        [0.008 * S, 0.044 * S],
        [0, 0.048 * S]
    ];
    const statorMesh = makeMesh('dryer_core_stator', makeLatheProfile(statorProfile, lodSeg(16, 12)), matMetal);
    statorMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(statorMesh);

    const ionicRingGeo = new THREE.TorusGeometry(0.064 * S, 0.008 * S, 8, segRadial);
    const ionicRing = makeMesh('dryer_core_ionic_ring', ionicRingGeo, matGlow, false);
    ionicRing.position.set(0, 0, 0.018 * S);
    corePivot.add(ionicRing);
    ionicRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.012 * S, 0.048 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const vane = makeMesh(`dryer_impeller_vane_${i}`, vaneGeo, matDark);
        vane.position.set(Math.cos(ang) * 0.050 * S, Math.sin(ang) * 0.050 * S, -0.014 * S);
        vane.rotation.set(0.35, 0, ang + Math.PI * 0.5);
        corePivot.add(vane);
    }
    vaneGeo.dispose();

    // 3. Rear OLED Telemetry Dial & Tactile Control Cluster (back_34 Hero Polish)
    const dialDiscGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rRearInner * 0.94, -0.012 * S],
        [L.rRearInner * 0.94, 0.012 * S],
        [0, 0.012 * S]
    ], segRadial);
    const dialDisc = markNamedPart(makeMesh('dryer_rear_dial_disc', dialDiscGeo, matDark));
    dialDisc.rotation.x = Math.PI * 0.5;
    dialDisc.position.set(0, L.barrelY, L.barrelZ - L.barrelHalfL + 0.032 * S);
    animGroup.add(dialDisc);

    const matDialDecal = makeCanvasDecal('mat_dryer_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E131B';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0.25 * Math.PI, 1.75 * Math.PI);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#334155';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('78°C', cx, cy - 12, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('IONIC +', cx, cy + 54, w * 0.52);
    }, {
        size: 384, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const dialDiam = L.rRearInner * 1.66;
    mountSurfaceDecal('dryer_rear_dial_decal', dialDisc, matDialDecal, [dialDiam, dialDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rRearInner * 0.90, 0],
        [L.rRearInner * 0.86, 0.008 * S],
        [0, 0.011 * S]
    ], segRadial);
    const rearLens = makeMesh('dryer_rear_glass_lens', lensGeo, matGlass, false);
    rearLens.rotation.x = -Math.PI * 0.5;
    rearLens.position.set(0, L.barrelY, L.barrelZ - L.barrelHalfL + 0.015 * S);
    animGroup.add(rearLens);

    const rearBtnGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const btnAngles = [-2.55, -0.59, 0.59, 2.55];
    for (let i = 0; i < btnAngles.length; i++) {
        const a = btnAngles[i];
        const rBtn = L.rBarrel * 0.84;
        const btn = makeMesh(`dryer_rear_btn_${i}`, rearBtnGeo, i % 2 === 0 ? matMetal : matTrim);
        btn.position.set(Math.cos(a) * rBtn, L.barrelY + Math.sin(a) * rBtn, L.barrelZ - L.barrelHalfL - 0.004 * S);
        animGroup.add(btn);
    }
    rearBtnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`dryer_led_dot_${i}`, ledGeo, matGlow, false);
        led.position.set((i - 1) * 0.022 * S, L.barrelY + L.rBarrel * 0.86, L.barrelZ - L.barrelHalfL - 0.006 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 4. Ergonomic Tapered Handle, Switch Bezel & Removable Magnetic Filter Cage
    const neckCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleTop * 1.16, 0],
        [L.rHandleTop * 1.24, 0.032 * S],
        [L.rHandleTop * 1.12, 0.088 * S],
        [0, 0.088 * S]
    ], segRadial);
    const neckCollar = makeMesh('dryer_neck_collar', neckCollarGeo, matMetal);
    neckCollar.position.set(0, L.baseLift + L.handleH - 0.048 * S, L.barrelZ - 0.01 * S);
    animGroup.add(neckCollar);

    const handleProfile = [
        [0, 0],
        [L.rHandleBot * 0.96, 0],
        [L.rHandleBot, 0.02 * S],
        [L.rHandleBot * 0.94, L.handleH * 0.24],
        [L.rHandleTop * 1.05, L.handleH * 0.62],
        [L.rHandleTop, L.handleH],
        [0, L.handleH]
    ];
    const handleMesh = markNamedPart(makeMesh('dryer_handle_grip', makeLatheProfile(handleProfile, segRadial), matGrip));
    handleMesh.position.set(0, L.baseLift, L.barrelZ - 0.01 * S);
    animGroup.add(handleMesh);

    const switchBezel = makeMesh('dryer_switch_bezel', makeRecessedPanel(0.046 * S, 0.155 * S, 0.026 * S, 0.008 * S, 0.012 * S, 0.004 * S), matDark);
    switchBezel.position.set(0, L.baseLift + L.handleH * 0.68, L.barrelZ + L.rHandleTop - 0.008 * S);
    animGroup.add(switchBezel);

    const powerSlider = makeMesh('dryer_power_slider', makeRoundedBox(0.022 * S, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
    powerSlider.position.set(0, L.baseLift + L.handleH * 0.72, L.barrelZ + L.rHandleTop + 0.004 * S);
    const coldShotBtn = makeMesh('dryer_coldshot_btn', makeRoundedBox(0.024 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matTrim);
    coldShotBtn.position.set(0, L.baseLift + L.handleH * 0.61, L.barrelZ + L.rHandleTop + 0.004 * S);
    animGroup.add(powerSlider, coldShotBtn);

    const filterCageGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBot * 1.04, 0],
        [L.rHandleBot * 1.06, 0.018 * S],
        [L.rHandleBot * 1.03, 0.115 * S],
        [L.rHandleBot * 0.96, 0.128 * S],
        [0, 0.128 * S]
    ], segRadial);
    const filterCage = markNamedPart(makeMesh('dryer_filter_cage', filterCageGeo, matMetal));
    filterCage.position.set(0, L.baseLift + 0.018 * S, L.barrelZ - 0.01 * S);
    animGroup.add(filterCage);

    const basePadGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleBot * 1.02, 0],
        [L.rHandleBot * 1.06, 0.012 * S],
        [L.rHandleBot * 1.02, 0.022 * S],
        [0, 0.022 * S]
    ], segRadial);
    const handleBasePad = makeMesh('dryer_handle_base_pad', basePadGeo, matGrip);
    handleBasePad.position.set(0, L.baseLift, L.barrelZ - 0.01 * S);
    animGroup.add(handleBasePad);

    const ribGeo = makeRoundedBox(0.009 * S, 0.092 * S, 0.009 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`dryer_filter_rib_${i}`, ribGeo, matDark);
        rib.position.set(Math.cos(a) * L.rHandleBot * 1.04, L.baseLift + 0.078 * S, L.barrelZ - 0.01 * S + Math.sin(a) * L.rHandleBot * 1.04);
        rib.rotation.y = -a;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Strain-relief power cord grommet & sculpted tail
    const cordGrommet = makeMesh('dryer_cord_grommet', makeRoundedBox(0.032 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.4), matDark);
    cordGrommet.position.set(0, L.baseLift + 0.044 * S, L.barrelZ - 0.01 * S - L.rHandleBot - 0.008 * S);
    animGroup.add(cordGrommet);

    const cordPts = [
        [0, L.baseLift + 0.044 * S, L.barrelZ - 0.01 * S - L.rHandleBot - 0.018 * S],
        [0, L.baseLift + 0.032 * S, L.barrelZ - 0.01 * S - L.rHandleBot - 0.068 * S],
        [0.032 * S, L.baseLift + 0.016 * S, L.barrelZ - 0.01 * S - L.rHandleBot - 0.096 * S],
        [0.072 * S, L.baseLift + 0.012 * S, L.barrelZ - 0.01 * S - L.rHandleBot - 0.088 * S]
    ];
    const cordTail = makeMesh('dryer_cord_tail', makeTaperedTube(cordPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 12, 8), matGrip);
    animGroup.add(cordTail);

    // 5. Magnetic Rotating Nozzle Attachment (nozzle_pivot)
    const nozzlePivot = markNamedPart(mountPivotAtLocal('nozzle_pivot', animGroup, [0, L.barrelY, L.barrelZ + L.barrelHalfL], {
        role: 'attachment_mount', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));

    if (nozzleStyle === 'concentrator') {
        const collarGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rBarrel * 0.92, -0.012 * S],
            [L.rBarrel * 0.94, 0.026 * S],
            [L.rBarrel * 0.88, 0.034 * S],
            [0, 0.034 * S]
        ], segRadial);
        const collar = makeMesh('dryer_concentrator_collar', collarGeo, matMetal);
        collar.rotation.x = Math.PI * 0.5;
        nozzlePivot.add(collar);

        const concPath = [
            [0, 0, 0.016 * S],
            [0, 0, 0.075 * S],
            [0, 0, 0.138 * S],
            [0, 0, 0.178 * S]
        ];
        const concStations = [
            { t: 0.0, profile: 'circle', scaleX: L.rBarrel * 0.88, scaleY: L.rBarrel * 0.88 },
            { t: 0.35, profile: 'circle', scaleX: L.rBarrel * 1.05, scaleY: L.rBarrel * 0.58 },
            { t: 0.75, profile: 'rect', scaleX: L.rBarrel * 1.24, scaleY: L.rBarrel * 0.28 },
            { t: 1.0, profile: 'rect', scaleX: L.rBarrel * 1.32, scaleY: L.rBarrel * 0.22 }
        ];
        const concBody = markNamedPart(makeMesh('dryer_concentrator_body', makeLoftSurface(concPath, concStations, {
            tubularSeg: 14, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matDark));
        nozzlePivot.add(concBody);

        const slotBaffle = makeMesh('dryer_concentrator_slot', makeRoundedBox(L.rBarrel * 2.38, L.rBarrel * 0.26, 0.018 * S, 0.005 * S, 2, 2.4), matTrim);
        slotBaffle.position.set(0, 0, 0.174 * S);
        nozzlePivot.add(slotBaffle);
    } else if (nozzleStyle === 'diffuser') {
        const diffBowlGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rBarrel * 0.90, -0.012 * S],
            [L.rBarrel * 0.94, 0.032 * S],
            [L.rBarrel * 1.42, 0.115 * S],
            [L.rBarrel * 1.56, 0.168 * S],
            [L.rBarrel * 1.46, 0.176 * S],
            [L.rBarrel * 1.34, 0.165 * S],
            [L.rBarrel * 1.10, 0.112 * S],
            [0, 0.095 * S]
        ], segRadial);
        const diffBowl = markNamedPart(makeMesh('dryer_diffuser_bowl', diffBowlGeo, matDark));
        diffBowl.rotation.x = Math.PI * 0.5;
        nozzlePivot.add(diffBowl);

        const diffRimGeo = new THREE.TorusGeometry(L.rBarrel * 1.48, 0.011 * S, 8, segRadial);
        const diffRim = makeMesh('dryer_diffuser_rim', diffRimGeo, matTrim);
        diffRim.position.set(0, 0, 0.172 * S);
        nozzlePivot.add(diffRim);
        diffRimGeo.dispose();

        const prongGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.013 * S, 0.048 * S],
            [0.008 * S, 0.088 * S],
            [0, 0.096 * S]
        ], lodSeg(10, 8));
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const p = makeMesh(`dryer_diffuser_prong_outer_${i}`, prongGeo, matBody);
            p.rotation.x = Math.PI * 0.5;
            p.position.set(Math.cos(a) * L.rBarrel * 1.06, Math.sin(a) * L.rBarrel * 1.06, 0.112 * S);
            nozzlePivot.add(p);
        }
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const p = makeMesh(`dryer_diffuser_prong_inner_${i}`, prongGeo, matMetal);
            p.rotation.x = Math.PI * 0.5;
            p.position.set(Math.cos(a) * L.rBarrel * 0.48, Math.sin(a) * L.rBarrel * 0.48, 0.096 * S);
            nozzlePivot.add(p);
        }
        prongGeo.dispose();
    }

    // 6. Optional Vanity Display Stand & Spec Plaque (hasStand)
    if (hasStand) {
        const plinth = markNamedPart(makeMesh('dryer_stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matGrip));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dryer_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.37), 0.011 * S, sz * (L.plinthD * 0.35));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleGeo = makeLatheProfile([
            [0, 0],
            [L.rHandleBot * 1.48, 0],
            [L.rHandleBot * 1.42, 0.038 * S],
            [L.rHandleBot * 1.24, 0.068 * S],
            [L.rHandleBot * 1.06, 0.068 * S],
            [L.rHandleBot * 1.06, 0.026 * S],
            [0, 0.026 * S]
        ], segRadial);
        const cradleCup = markNamedPart(makeMesh('dryer_stand_cradle', cradleGeo, matMetal));
        cradleCup.position.set(0, L.plinthH - 0.008 * S, L.barrelZ - 0.01 * S);
        animGroup.add(cradleCup);

        // Asymmetric magnetic accessory dock pad on +X side of plinth
        const magDockGeo = makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.070 * S, 0.018 * S],
            [0.056 * S, 0.022 * S],
            [0, 0.022 * S]
        ], segRadial);
        const magDock = makeMesh('dryer_stand_mag_dock', magDockGeo, matTrim);
        magDock.position.set(L.plinthW * 0.30, L.plinthH - 0.004 * S, 0.02 * S);
        animGroup.add(magDock);

        const plaqueHousing = markNamedPart(makeMesh('dryer_stand_plaque_bezel', makeRoundedBox(0.28 * S, 0.072 * S, 0.034 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_dryer_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('IONIC PRO', 36, h * 0.40, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('110K RPM · SMART HEAT', 36, h * 0.74, w - 72);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dryer_stand_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.barrelY + L.rBarrel + 0.14 * S, L.barrelZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', nozzlePivot, [0, 0, L.nozzleTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_dryer_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([barrelMesh], { name: 'col_dryer_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'prop' });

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