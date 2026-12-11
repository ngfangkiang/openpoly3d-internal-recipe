// Asset: water_straw | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Reusable stylized bendy water straw showcase with articulated flex-neck, silicone tip, and tethered droplet dust cap.
// Primary: Lathe hollow-bore shaft + accordion bellows | Secondary: Plinth coaster & grip collar | Tertiary: 512px spec plaque & charm.

export const meta = {
    id: 'water_straw',
    name: 'Reusable Bendy Water Straw',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'bendable_neck', 'removable_cap'],
    sceneTags: ['water', 'straw', 'hydration', 'drinkware', 'reusable', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_frost', options: ['aqua_frost', 'coral_pastel', 'mint_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bendAngleDeg: { type: 'number', group: 'proportion', default: 35, min: 15, max: 55, step: 5 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasDustCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aqua Frost Hero', values: { colorway: 'aqua_frost', accentColor: '', bendAngleDeg: 35, hasPedestal: true, hasDustCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Travel Straw', values: { colorway: 'mint_steel', accentColor: '', bendAngleDeg: 20, hasPedestal: false, hasDustCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Edition', values: { colorway: 'coral_pastel', accentColor: '', bendAngleDeg: 45, hasPedestal: true, hasDustCap: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Glow Hydration', values: { colorway: 'aqua_frost', accentColor: '#00E5FF', bendAngleDeg: 30, hasPedestal: true, hasDustCap: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Deep Bend Standalone', values: { colorway: 'coral_pastel', accentColor: '#FF9E2C', bendAngleDeg: 50, hasPedestal: false, hasDustCap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['insulated_water_tumbler', 'boba_cup_lid', 'straw_cleaning_brush', 'silicone_travel_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_frost', 'coral_pastel', 'mint_steel'], 'aqua_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bendAngleDeg = clamp(options.bendAngleDeg, 15, 55, 35);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasDustCap = options.hasDustCap !== undefined ? Boolean(options.hasDustCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bendAngleDeg, hasPedestal, hasDustCap, nightMode, scale: S });

    const PALETTES = {
        aqua_frost: { body: '#7BD5F5', silicone: '#E8F7FC', metal: '#B8C4D0', plinth: '#252B36', cap: '#3AA6E8', glow: '#00E5FF' },
        coral_pastel: { body: '#F48C84', silicone: '#FFF1EB', metal: '#D4A24C', plinth: '#2D2528', cap: '#E85D75', glow: '#FF9E2C' },
        mint_steel: { body: '#B8C4D0', silicone: '#D6F5E8', metal: '#5C7285', plinth: '#232C2D', cap: '#3B8C5A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const strawBaseY = hasPedestal ? plinthH + 0.018 * S : 0.022 * S;
    const lowerLen = 0.62 * S;
    const bellowsBaseY = strawBaseY + lowerLen;
    const bellowsH = 0.14 * S;
    const bellowsTopY = bellowsBaseY + bellowsH;

    const L = strictLayout({
        S,
        plinthW: 0.64 * S,
        plinthH,
        plinthD: 0.54 * S,
        rStraw: 0.056 * S,
        rBore: 0.039 * S,
        strawBaseY,
        lowerLen,
        gripY: strawBaseY + lowerLen * 0.44,
        bellowsBaseY,
        bellowsH,
        bellowsTopY,
        upperLen: 0.29 * S,
        bendRad: (bendAngleDeg * Math.PI) / 180
    });

    const matBody = makeMat('mat_straw_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matSilicone = makeMat('mat_straw_silicone', 'secondary_trim', {
        color: pal.silicone, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_straw_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_straw_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matCap = makeMat('mat_straw_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45
    });
    const matBore = makeMat('mat_straw_bore', 'secondary_trim', {
        color: '#1A2028', roughness: 0.90, metalness: 0.0
    });
    const matGlass = makeMat('mat_straw_glass', 'glass_clear', {
        color: '#A8E6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_straw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_straw_body) matByName.mat_straw_body.color.set(p.body);
        if (matByName.mat_straw_silicone) matByName.mat_straw_silicone.color.set(p.silicone);
        if (matByName.mat_straw_metal) matByName.mat_straw_metal.color.set(p.metal);
        if (matByName.mat_straw_plinth) matByName.mat_straw_plinth.color.set(p.plinth);
        if (matByName.mat_straw_cap) matByName.mat_straw_cap.color.set(p.cap);
        if (matByName.mat_straw_glow) {
            matByName.mat_straw_glow.color.set(g);
            setDayEmissive(matByName.mat_straw_glow, g, 0.30);
            setNightEmissive(matByName.mat_straw_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('straw_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`straw_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('straw_plaque_bezel', makeRoundedBox(0.30 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_straw_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(54, 34);
            ctx2d.quadraticCurveTo(84, 90, 54, 118);
            ctx2d.quadraticCurveTo(24, 90, 54, 34);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('AQUA SIP', 102, 74, w - 126);
            ctx2d.fillStyle = '#9BB8CC';
            ctx2d.font = '600 26px sans-serif';
            ctx2d.fillText('BPA FREE  ·  FLEX NECK', 102, 116, w - 126);
        }, { width: 512, height: 156, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('straw_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearVent = makeMesh('straw_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.54, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S), matMetal);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.010 * S);
        animGroup.add(rearVent);

        const dockGeo = makeLatheProfile([
            [0, 0],
            [L.rStraw * 2.15, 0],
            [L.rStraw * 2.15, 0.022 * S],
            [L.rStraw * 1.65, 0.048 * S],
            [L.rStraw * 1.28, 0.056 * S],
            [0, 0.056 * S]
        ], 20);
        const dockMesh = markNamedPart(makeMesh('straw_dock_collar', dockGeo, matMetal));
        dockMesh.position.set(0, L.plinthH - 0.010 * S, 0);
        animGroup.add(dockMesh);

        const ledRingGeo = new THREE.TorusGeometry(L.rStraw * 1.72, 0.008 * S, 8, 24);
        const ledRing = makeMesh('straw_dock_led_ring', ledRingGeo, matGlow, false);
        ledRing.rotation.x = Math.PI * 0.5;
        ledRing.position.set(0, L.plinthH + 0.028 * S, 0);
        animGroup.add(ledRing);
        ledRingGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gripY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(0.24 * S, 0.012 * S, 8, 28);
        const orbitRing = makeMesh('straw_orbit_ring', orbitGeo, matMetal);
        orbitRing.rotation.set(0.52, 0, 0.22);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const dropBeadGeo = makeLatheProfile([
            [0, -0.026 * S], [0.020 * S, -0.014 * S], [0.018 * S, 0.004 * S], [0.008 * S, 0.022 * S], [0, 0.032 * S]
        ], 12);
        for (const [idx, ang] of [0.35, 3.5].entries()) {
            const bead = makeMesh(`straw_orbit_drop_${idx}`, dropBeadGeo, matGlass, false);
            bead.position.set(Math.cos(ang) * 0.24 * S, Math.sin(ang) * 0.11 * S, Math.sin(ang) * 0.20 * S);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        dropBeadGeo.dispose();
    }

    const baseBumperGeo = makeLatheProfile([
        [0, 0],
        [L.rStraw * 1.44, 0],
        [L.rStraw * 1.48, 0.014 * S],
        [L.rStraw * 1.32, 0.038 * S],
        [L.rStraw * 1.12, 0.056 * S],
        [0, 0.056 * S]
    ], 18);
    const baseBumper = markNamedPart(makeMesh('straw_base_bumper', baseBumperGeo, matSilicone));
    baseBumper.position.set(0, hasPedestal ? L.strawBaseY - 0.014 * S : 0, 0);
    animGroup.add(baseBumper);

    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rStraw * 1.16, 0],
        [L.rStraw * 1.18, 0.028 * S],
        [L.rStraw * 1.06, 0.042 * S],
        [0, 0.042 * S]
    ], 18);
    const baseFerrule = makeMesh('straw_base_ferrule', ferruleGeo, matMetal);
    baseFerrule.position.set(0, L.strawBaseY + 0.024 * S, 0);
    animGroup.add(baseFerrule);

    const lowerShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rStraw * 0.96, 0],
        [L.rStraw, 0.020 * S],
        [L.rStraw, L.lowerLen - 0.020 * S],
        [L.rStraw * 0.94, L.lowerLen],
        [0, L.lowerLen]
    ], 22);
    const lowerShaft = markNamedPart(makeMesh('straw_lower_shaft', lowerShaftGeo, matBody));
    lowerShaft.position.set(0, L.strawBaseY, 0);
    animGroup.add(lowerShaft);

    const lowerBoreGeo = makeLatheProfile([
        [0, 0],
        [L.rBore, 0],
        [L.rBore, 0.016 * S],
        [0, 0.016 * S]
    ], 14);
    const lowerBore = makeMesh('straw_inner_bore_lower', lowerBoreGeo, matBore, false);
    lowerBore.position.set(0, L.strawBaseY - 0.004 * S, 0);
    animGroup.add(lowerBore);

    const gripCollarGeo = makeLatheProfile([
        [0, -0.068 * S],
        [L.rStraw * 1.04, -0.068 * S],
        [L.rStraw * 1.24, -0.046 * S],
        [L.rStraw * 1.26, 0.046 * S],
        [L.rStraw * 1.04, 0.068 * S],
        [0, 0.068 * S]
    ], 20);
    const gripCollar = markNamedPart(makeMesh('straw_grip_collar', gripCollarGeo, matSilicone));
    gripCollar.position.set(0, L.gripY, 0);
    animGroup.add(gripCollar);

    const gripRibGeo = makeRoundedBox(0.016 * S, 0.088 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const rib = makeMesh(`straw_grip_rib_${i}`, gripRibGeo, matCap);
        rib.position.set(Math.cos(ang) * L.rStraw * 1.18, L.gripY, Math.sin(ang) * L.rStraw * 1.18);
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    gripRibGeo.dispose();

    const rearClip = makeMesh('straw_rear_clip', makeRoundedBox(0.036 * S, 0.115 * S, 0.032 * S, 0.008 * S, 2, 2.4), matMetal);
    rearClip.position.set(0, L.gripY, -(L.rStraw * 1.24));
    animGroup.add(rearClip);

    const ringBandGeo = new THREE.TorusGeometry(L.rStraw * 1.03, 0.0075 * S, 8, 22);
    for (const [idx, frac] of [0.22, 0.68, 0.84].entries()) {
        const band = makeMesh(`straw_measure_ring_${idx}`, ringBandGeo, matMetal);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, L.strawBaseY + L.lowerLen * frac, 0);
        animGroup.add(band);
    }
    ringBandGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.rStraw * 2.05, L.gripY, 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    makeStrutBetween('straw_charm_link', [-L.rStraw * 1.16, L.gripY, 0.008 * S], [-L.rStraw * 1.72, L.gripY, 0.016 * S], 0.011 * S, matMetal, { embed: 0.010 * S, parent: animGroup });
    const charmBezelGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 20);
    const charmBezel = makeMesh('straw_charm_bezel', charmBezelGeo, matMetal);
    corePivot.add(charmBezel);
    charmBezelGeo.dispose();
    const charmCore = makeMesh('straw_charm_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
    corePivot.add(charmCore);

    const bellowsCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rStraw * 0.82, 0],
        [L.rStraw * 0.82, L.bellowsH + 0.020 * S],
        [0, L.bellowsH + 0.020 * S]
    ], 16);
    const bellowsCore = makeMesh('straw_bellows_core', bellowsCoreGeo, matSilicone);
    bellowsCore.position.set(0, L.bellowsBaseY - 0.014 * S, 0);
    animGroup.add(bellowsCore);

    const pleatGeo = makeLatheProfile([
        [0, -0.013 * S],
        [L.rStraw * 0.86, -0.013 * S],
        [L.rStraw * 1.24, 0],
        [L.rStraw * 0.86, 0.013 * S],
        [0, 0.013 * S]
    ], 20);
    for (let i = 0; i < 5; i++) {
        const pleat = makeMesh(`straw_bellows_${i}`, pleatGeo, i % 2 === 0 ? matSilicone : matBody);
        pleat.position.set(0, L.bellowsBaseY + (i + 0.5) * (L.bellowsH / 5), 0);
        animGroup.add(pleat);
    }
    pleatGeo.dispose();

    const neckBendPivot = markNamedPart(mountPivotAtLocal('neck_bend_pivot', animGroup, [0, L.bellowsTopY - 0.014 * S, 0], {
        role: 'hinge_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 55] }
    }));
    const neckBendOffset = makeOffsetGroup(neckBendPivot, 'neck_bend_offset', { rot: [L.bendRad, 0, 0] });

    const knuckleGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rStraw * 0.96, -0.018 * S],
        [L.rStraw * 1.14, 0.004 * S],
        [L.rStraw * 1.02, 0.032 * S],
        [0, 0.032 * S]
    ], 18);
    neckBendOffset.add(makeMesh('straw_neck_knuckle', knuckleGeo, matSilicone));

    const upperTubeGeo = makeLatheProfile([
        [0, 0.016 * S],
        [L.rStraw * 0.98, 0.016 * S],
        [L.rStraw * 0.96, L.upperLen - 0.014 * S],
        [L.rStraw * 0.86, L.upperLen],
        [0, L.upperLen]
    ], 20);
    neckBendOffset.add(markNamedPart(makeMesh('straw_upper_tube', upperTubeGeo, matBody)));

    const siliconeTipGeo = makeLatheProfile([
        [0, L.upperLen * 0.54],
        [L.rStraw * 0.98, L.upperLen * 0.54],
        [L.rStraw * 1.10, L.upperLen * 0.62],
        [L.rStraw * 1.08, L.upperLen * 0.94],
        [L.rStraw * 0.94, L.upperLen + 0.010 * S],
        [L.rBore * 1.02, L.upperLen + 0.010 * S],
        [L.rBore * 0.98, L.upperLen - 0.008 * S],
        [0, L.upperLen - 0.008 * S]
    ], 22);
    neckBendOffset.add(markNamedPart(makeMesh('straw_silicone_tip', siliconeTipGeo, matSilicone)));

    const tipLipGeo = new THREE.TorusGeometry(L.rStraw * 0.94, 0.011 * S, 8, 22);
    const tipLip = makeMesh('straw_tip_lip', tipLipGeo, matCap);
    tipLip.rotation.x = Math.PI * 0.5;
    tipLip.position.set(0, L.upperLen + 0.004 * S, 0);
    neckBendOffset.add(tipLip);
    tipLipGeo.dispose();

    const upperBoreGeo = makeLatheProfile([
        [0, 0],
        [L.rBore * 0.95, 0],
        [L.rBore * 0.95, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    const upperBore = makeMesh('straw_upper_bore', upperBoreGeo, matBore, false);
    upperBore.position.set(0, L.upperLen - 0.006 * S, 0);
    neckBendOffset.add(upperBore);

    const tetherCollarGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rStraw * 1.18, -0.014 * S],
        [L.rStraw * 1.22, 0],
        [L.rStraw * 1.18, 0.014 * S],
        [0, 0.016 * S]
    ], 18);
    const tetherCollar = makeMesh('straw_tether_collar', tetherCollarGeo, matCap);
    tetherCollar.position.set(0, L.upperLen * 0.36, 0);
    neckBendOffset.add(tetherCollar);

    if (hasDustCap) {
        const capX = L.rStraw * 2.15;
        const capY = L.upperLen * 0.72;
        const tetherGeo = makeTaperedTube([
            [L.rStraw * 1.08, L.upperLen * 0.36, 0],
            [L.rStraw * 1.85, L.upperLen * 0.42, 0],
            [capX + 0.016 * S, L.upperLen * 0.56, 0],
            [capX, capY - 0.012 * S, 0]
        ], 0.010 * S, 16, 8, { profile: 'strap', widthHint: [0, 0, 1] });
        neckBendOffset.add(makeMesh('straw_cap_tether', tetherGeo, matCap));

        const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', neckBendOffset, [capX, capY, 0], {
            role: 'hinge_flap', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
        }));
        const capPlugGeo = makeLatheProfile([
            [0, -0.022 * S],
            [L.rStraw * 0.78, -0.022 * S],
            [L.rStraw * 0.84, 0.008 * S],
            [0, 0.008 * S]
        ], 16);
        capPivot.add(makeMesh('straw_dust_cap_plug', capPlugGeo, matSilicone));

        const capDropGeo = makeLatheProfile([
            [0, 0],
            [L.rStraw * 1.05, 0.006 * S],
            [L.rStraw * 1.16, 0.032 * S],
            [L.rStraw * 0.88, 0.068 * S],
            [L.rStraw * 0.38, 0.104 * S],
            [0, 0.128 * S]
        ], 18);
        capPivot.add(markNamedPart(makeMesh('straw_dust_cap_body', capDropGeo, matCap)));

        const capGloss = makeMesh('straw_dust_cap_gloss', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlass, false);
        capGloss.position.set(0.018 * S, 0.048 * S, 0.032 * S);
        capPivot.add(capGloss);
    }

    const tipWorldY = L.bellowsTopY + Math.cos(L.bendRad) * L.upperLen;
    const tipWorldZ = Math.sin(L.bendRad) * L.upperLen;
    addSocket('label_anchor', animGroup, [0, tipWorldY + 0.14 * S, tipWorldZ * 0.5], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.gripY, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider(animGroup, { name: 'col_straw_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(neckBendOffset, { name: 'col_straw_upper', type: 'capsule', parentNode: neckBendPivot, axis: 'y', layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}