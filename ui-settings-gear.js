// Asset: ui_settings_gear | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: G2 beveled Web3D settings gear on matte showcase plinth with interlocking counter-rotating pinion, recessed hub dial & night glow.

export const meta = {
    id: 'ui_settings_gear',
    name: '3D Settings Gear Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'rotary_gear'],
    sceneTags: ['ui', 'icon', 'settings', 'gear', 'cog', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'titanium_amber', 'mint_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.28, step: 0.04 },
        toothCount: { type: 'integer', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasSecondaryGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Gear',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, toothCount: 8, hasSecondaryGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Minimal Cog',
            values: { colorway: 'mint_slate', accentColor: '', extrudeDepth: 0.12, toothCount: 6, hasSecondaryGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Precision Gear',
            values: { colorway: 'titanium_amber', accentColor: '', extrudeDepth: 0.28, toothCount: 12, hasSecondaryGear: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Mode',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, toothCount: 8, hasSecondaryGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single 10-Tooth Brass',
            values: { colorway: 'titanium_amber', accentColor: '#FF9E2C', extrudeDepth: 0.24, toothCount: 10, hasSecondaryGear: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ui_notification_bell', 'ui_cloud_sync_badge', 'ui_security_shield', 'ui_analytics_cube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'titanium_amber', 'mint_slate'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.12, 0.28, 0.18);
    const toothCount = clampInt(options.toothCount, 6, 12, 8);
    const hasSecondaryGear = options.hasSecondaryGear !== undefined ? Boolean(options.hasSecondaryGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, toothCount, hasSecondaryGear, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { primary: '#DCE4EE', metal: '#2F6FD6', trim: '#8A9BB0', plinth: '#232833', glass: '#8FD3F4', glow: '#00E5FF' },
        titanium_amber: { primary: '#C5CDD6', metal: '#D4A24C', trim: '#56606E', plinth: '#262320', glass: '#B8D8EA', glow: '#FF9E2C' },
        mint_slate: { primary: '#E4F1EC', metal: '#3B8C5A', trim: '#6B828E', plinth: '#222C32', glass: '#9CE3D0', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rOuter = 0.42 * S;
    const rInner = 0.315 * S;
    const rBore = 0.145 * S;
    const rPinionOuter = 0.21 * S;
    const rPinionInner = 0.145 * S;
    const rPinionBore = 0.055 * S;
    const meshDist = rInner + rPinionOuter - 0.018 * S;
    const pinionAngle = 0.68;

    const L = strictLayout({
        S,
        plinthW: 0.84 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        gearD: extrudeDepth * S,
        gearY: 0.15 * S + 0.17 * S + rOuter,
        rOuter,
        rInner,
        rBore,
        rPinionOuter,
        rPinionInner,
        rPinionBore,
        pinionX: Math.cos(pinionAngle) * meshDist,
        pinionY: (0.15 * S + 0.17 * S + rOuter) + Math.sin(pinionAngle) * meshDist,
        pinionD: extrudeDepth * 0.72 * S,
        axleRearZ: -(extrudeDepth * 0.5 + 0.085) * S
    });

    const matGearBody = makeMat('mat_gear_body', 'primary_surface', {
        color: pal.primary, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.84, hdrClearcoat: 0.55
    });
    const matHardware = makeMat('mat_gear_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrimSteel = makeMat('mat_gear_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_gear_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gear_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_gear_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gear_body) matByName.mat_gear_body.color.set(p.primary);
        if (matByName.mat_gear_hardware) matByName.mat_gear_hardware.color.set(p.metal);
        if (matByName.mat_gear_trim) matByName.mat_gear_trim.color.set(p.trim);
        if (matByName.mat_gear_plinth) matByName.mat_gear_plinth.color.set(p.plinth);
        if (matByName.mat_gear_glass) matByName.mat_gear_glass.color.set(p.glass);
        if (matByName.mat_gear_glow) {
            matByName.mat_gear_glow.color.set(g);
            setDayEmissive(matByName.mat_gear_glow, g, 0.35);
            setNightEmissive(matByName.mat_gear_glow, g, 1.45);
        }
    });

    const makeCirclePts = (radius, segs = 24, reverse = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // --- 1. Showcase Plinth, Feet, Front Plaque & Rear Service Bay ---
    const plinth = markNamedPart(makeMesh(
        'gear_showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gear_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrimSteel);
            foot.position.set(sx * (L.plinthW * 0.39), 0.016 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'gear_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
        matHardware
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_gear_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(68, h * 0.5, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#121722';
        ctx2d.beginPath();
        ctx2d.arc(68, h * 0.5, 10, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SETTINGS', 114, h * 0.44, w - 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(114, h * 0.70, w * 0.46, 12);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('gear_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = makeMesh(
        'gear_plinth_rear_bay',
        makeRecessedPanel(0.38 * S, 0.078 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S),
        matTrimSteel
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.5 + 0.014 * S, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearBay);

    // --- 2. Rear Pedestal Stand & Axle Housing (Zero Floating) ---
    const standBaseY = L.plinthH + 0.010 * S;
    const stemBaseCollar = makeMesh(
        'gear_stem_collar_base',
        makeRoundedBox(0.24 * S, 0.044 * S, 0.22 * S, 0.014 * S, 2, 2.5),
        matHardware
    );
    stemBaseCollar.position.set(0, standBaseY + 0.016 * S, L.axleRearZ);
    animGroup.add(stemBaseCollar);

    const stemPillar = makeStrutBetween(
        'gear_stem_pillar',
        [0, standBaseY + 0.02 * S, L.axleRearZ],
        [0, L.gearY, L.axleRearZ],
        [0.068 * S, 0.056 * S],
        matTrimSteel,
        { embed: 0.020 * S, radialSeg: 14, parent: animGroup }
    );
    markNamedPart(stemPillar);

    const axleHousing = markNamedPart(makeMesh(
        'gear_rear_axle_housing',
        makeBeveledExtrude(makeCirclePts(0.115 * S, 20), 0.14 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }),
        matPlinth
    ));
    axleHousing.position.set(0, L.gearY, L.axleRearZ - 0.01 * S);
    animGroup.add(axleHousing);

    const axleShaft = makeStrutBetween(
        'gear_main_axle_shaft',
        [0, L.gearY, L.axleRearZ],
        [0, L.gearY, 0.02 * S],
        [0.055 * S, 0.055 * S],
        matTrimSteel,
        { embed: 0.020 * S, radialSeg: 14, parent: animGroup }
    );
    markNamedPart(axleShaft);

    const axleEndCap = makeMesh(
        'gear_rear_axle_cap',
        makeBeveledExtrude(makeCirclePts(0.082 * S, 18), 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }),
        matHardware
    );
    axleEndCap.position.set(0, L.gearY, L.axleRearZ - 0.082 * S);
    animGroup.add(axleEndCap);

    // --- 3. Hero Main Settings Gear (core_pivot, Z-Spin) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.gearY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogPts = makeCogPoints(toothCount, L.rOuter, L.rInner, 0.46);
    const boreHolePts = makeCirclePts(L.rBore, 24, true);
    const mainGearMesh = markNamedPart(makeMesh(
        'gear_main_wheel',
        makeBeveledExtrude(cogPts, L.gearD, 0.020 * S, {
            axis: 'z',
            cornerRadius: 0.014 * S,
            bevelSegments: 3,
            bevelHighlight: 0.28,
            holes: [boreHolePts]
        }),
        matGearBody
    ));
    corePivot.add(mainGearMesh);

    const flangeGeo = makeBeveledExtrude(
        makeCirclePts(L.rInner * 0.78, 28),
        0.028 * S,
        0.008 * S,
        { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rBore * 1.10, 24, true)] }
    );
    const frontFlange = markNamedPart(makeMesh('gear_hub_flange_front', flangeGeo, matHardware));
    frontFlange.position.set(0, 0, L.gearD * 0.5 + 0.006 * S);
    const rearFlange = makeMesh('gear_hub_flange_rear', flangeGeo, matHardware);
    rearFlange.position.set(0, 0, -L.gearD * 0.5 - 0.006 * S);
    corePivot.add(frontFlange, rearFlange);
    flangeGeo.dispose();

    const glassBearingGeo = makeBeveledExtrude(
        makeCirclePts(L.rBore * 1.06, 24),
        L.gearD * 0.86,
        0.008 * S,
        { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rBore * 0.72, 20, true)] }
    );
    const glassBearing = markNamedPart(makeMesh('gear_glass_bearing', glassBearingGeo, matGlass, false));
    corePivot.add(glassBearing);

    const glowRingGeo = new THREE.TorusGeometry(L.rBore * 0.88, 0.016 * S, 10, 28);
    const frontGlowRing = markNamedPart(makeMesh('gear_core_glow_ring', glowRingGeo, matGlow, false));
    frontGlowRing.position.set(0, 0, L.gearD * 0.5 + 0.014 * S);
    const rearGlowRing = makeMesh('gear_rear_glow_ring', glowRingGeo, matGlow, false);
    rearGlowRing.position.set(0, 0, -L.gearD * 0.5 - 0.014 * S);
    corePivot.add(frontGlowRing, rearGlowRing);
    glowRingGeo.dispose();

    const rCap = L.rBore * 0.70;
    const frontCap = markNamedPart(makeMesh(
        'gear_hub_center_cap',
        makeBeveledExtrude(makeCirclePts(rCap, 22), 0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }),
        matPlinth
    ));
    frontCap.position.set(0, 0, L.gearD * 0.5 - 0.008 * S);
    corePivot.add(frontCap);

    const matHubDial = makeCanvasDecal('mat_gear_hub_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E2A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EE';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.37, cy + Math.sin(a) * w * 0.37);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const dialDiam = rCap * 1.72;
    mountSurfaceDecal('gear_hub_dial_face', frontCap, matHubDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const boltGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
    const boltRingR = (L.rInner * 0.78 + L.rBore * 1.12) * 0.5;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bolt = makeMesh(`gear_front_bolt_${i + 1}`, boltGeo, matTrimSteel);
        bolt.position.set(Math.cos(ang) * boltRingR, Math.sin(ang) * boltRingR, L.gearD * 0.5 + 0.022 * S);
        corePivot.add(bolt);
    }
    boltGeo.dispose();

    const ribGeo = makeRoundedBox(0.038 * S, (L.rInner - L.rBore) * 0.62, 0.024 * S, 0.007 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`gear_rear_rib_${i + 1}`, ribGeo, matTrimSteel);
        const rMid = (L.rInner * 0.84 + L.rBore * 1.05) * 0.5;
        rib.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, -L.gearD * 0.5 - 0.012 * S);
        rib.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(rib);
    }
    ribGeo.dispose();

    // --- 4. Interlocking Secondary Pinion Gear & Orbital Halo (Structure Toggle) ---
    if (hasSecondaryGear) {
        const pinionArm = makeStrutBetween(
            'gear_pinion_bracket_arm',
            [0, L.gearY, L.axleRearZ],
            [L.pinionX, L.pinionY, L.axleRearZ + 0.015 * S],
            [0.040 * S, 0.032 * S],
            matTrimSteel,
            { embed: 0.020 * S, radialSeg: 12, parent: animGroup }
        );
        markNamedPart(pinionArm);

        const pinionShaft = makeStrutBetween(
            'gear_pinion_axle_shaft',
            [L.pinionX, L.pinionY, L.axleRearZ + 0.015 * S],
            [L.pinionX, L.pinionY, 0.01 * S],
            [0.034 * S, 0.034 * S],
            matTrimSteel,
            { embed: 0.018 * S, radialSeg: 12, parent: animGroup }
        );
        markNamedPart(pinionShaft);

        const pinionPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.pinionX, L.pinionY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const pinionPts = makeCogPoints(6, L.rPinionOuter, L.rPinionInner, 0.46);
        const pinionGear = markNamedPart(makeMesh(
            'gear_pinion_wheel',
            makeBeveledExtrude(pinionPts, L.pinionD, 0.014 * S, {
                axis: 'z',
                cornerRadius: 0.009 * S,
                bevelSegments: 2,
                bevelHighlight: 0.25,
                holes: [makeCirclePts(L.rPinionBore, 18, true)]
            }),
            matHardware
        ));
        pinionGear.rotation.z = Math.PI / 6;
        pinionPivot.add(pinionGear);

        const pinionCap = makeMesh(
            'gear_pinion_hub_cap',
            makeBeveledExtrude(makeCirclePts(L.rPinionBore * 1.45, 16), L.pinionD + 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }),
            matPlinth
        );
        pinionPivot.add(pinionCap);

        const pinionCore = makeMesh('gear_pinion_glow_core', new THREE.SphereGeometry(0.036 * S, 12, 8), matGlow, false);
        pinionCore.position.set(0, 0, L.pinionD * 0.5 + 0.012 * S);
        pinionPivot.add(pinionCore);

        const orbitPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.gearY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const orbitRingGeo = new THREE.TorusGeometry(0.56 * S, 0.016 * S, 8, 32);
        const orbitRing = makeMesh('gear_orbit_halo', orbitRingGeo, matTrimSteel, false);
        orbitRing.rotation.set(0.52, 0.18, 0.34);
        orbitRing.userData.allowFloat = true;
        orbitPivot.add(orbitRing);
        orbitRingGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const orbNode = makeMesh(`gear_orbit_node_${sgn > 0 ? 'a' : 'b'}`, nodeGeo, matGlow, false);
            orbNode.position.set(sgn * 0.56 * S, 0, 0);
            orbNode.userData.allowFloat = true;
            orbitRing.add(orbNode);
        }
        nodeGeo.dispose();
    }

    // --- 5. Standard Sockets & Colliders ---
    const topAnchorY = hasSecondaryGear ? (L.pinionY + L.rPinionOuter + 0.14 * S) : (L.gearY + L.rOuter + 0.14 * S);
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_gear_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_gear_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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