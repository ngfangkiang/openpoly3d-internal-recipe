// Asset: vacuum_drink_flask | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Insulated Vacuum Drink Flask — Commercial Web3D Showcase Hero with Smart Temp Cap, Grip Flutes & Optional Plinth
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'vacuum_drink_flask',
    name: 'Insulated Vacuum Drink Flask',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_hero', 'openable_lid'],
    sceneTags: ['flask', 'thermos', 'bottle', 'vacuum', 'drinkware', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_cobalt', options: ['alpine_cobalt', 'matcha_sage', 'terracotta_ember', 'obsidian_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flaskHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCarryLoop: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Cobalt Hero',
            values: { colorway: 'alpine_cobalt', accentColor: '', flaskHeight: 1.0, hasCarryLoop: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Matcha Bottle',
            values: { colorway: 'matcha_sage', accentColor: '', flaskHeight: 0.85, hasCarryLoop: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Terracotta Expedition',
            values: { colorway: 'terracotta_ember', accentColor: '', flaskHeight: 1.2, hasCarryLoop: true, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Smart LED Night',
            values: { colorway: 'obsidian_titanium', accentColor: '#00E5FF', flaskHeight: 1.05, hasCarryLoop: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Matcha Carry',
            values: { colorway: 'matcha_sage', accentColor: '#FF9E2C', flaskHeight: 0.95, hasCarryLoop: true, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['smart_coffee_tumbler', 'ceramic_pour_over_kettle', 'insulated_lunch_bento', 'portable_espresso_maker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cobalt', 'matcha_sage', 'terracotta_ember', 'obsidian_titanium'], 'alpine_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flaskHeight = clamp(options.flaskHeight, 0.85, 1.2, 1.0);
    const hasCarryLoop = options.hasCarryLoop !== undefined ? Boolean(options.hasCarryLoop) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flaskHeight, hasCarryLoop, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        alpine_cobalt: { body: '#2B62B8', rubber: '#252B36', steel: '#C2CDD8', hardware: '#D4A24C', plinth: '#232833', glow: '#00E5FF', label: 'ALPINE 750' },
        matcha_sage: { body: '#4D8B63', rubber: '#2D3630', steel: '#CCD5CE', hardware: '#D4A24C', plinth: '#262E29', glow: '#6EE7B7', label: 'MATCHA 750' },
        terracotta_ember: { body: '#C65B3D', rubber: '#332824', steel: '#D2C9C2', hardware: '#E0AC52', plinth: '#2B2422', glow: '#FF9E2C', label: 'EMBER 750' },
        obsidian_titanium: { body: '#2F3640', rubber: '#1C2026', steel: '#9AA6B4', hardware: '#C8A252', plinth: '#1B1F27', glow: '#00E5FF', label: 'TITAN 750' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const baseY = hasPedestal ? plinthH - 0.006 * S : 0;
    const bodyH = 0.72 * flaskHeight * S;
    const neckH = 0.08 * S;
    const capCollarH = 0.11 * S;
    const capDomeH = 0.065 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinthBot: 0.37 * S,
        rPlinthTop: 0.33 * S,
        baseY,
        rBody: 0.185 * S,
        rBoot: 0.193 * S,
        rNeck: 0.128 * S,
        rCap: 0.136 * S,
        bootH: 0.125 * S,
        bodyH,
        neckH,
        capCollarH,
        capDomeH,
        gripY0: baseY + 0.19 * flaskHeight * S,
        gripY1: baseY + 0.44 * flaskHeight * S,
        shoulderY: baseY + bodyH,
        capBaseY: baseY + bodyH + neckH - 0.015 * S,
        capHingeY: baseY + bodyH + neckH - 0.015 * S + capCollarH,
        rOrbit: 0.32 * S,
        hasCarryLoop,
        hasPedestal
    });

    const matBody = makeMat('mat_flask_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.12, hdrClearcoat: 0.50, hdrClearcoatRoughness: 0.18
    });
    const matSteel = makeMat('mat_flask_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matHardware = makeMat('mat_flask_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_flask_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_flask_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.28, depthWrite: false
    });
    const matGlow = makeMat('mat_flask_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flask_body) matByName.mat_flask_body.color.set(p.body);
        if (matByName.mat_flask_steel) matByName.mat_flask_steel.color.set(p.steel);
        if (matByName.mat_flask_hardware) matByName.mat_flask_hardware.color.set(p.hardware);
        if (matByName.mat_flask_rubber) matByName.mat_flask_rubber.color.set(p.rubber);
        if (matByName.mat_flask_plinth) matByName.mat_flask_plinth.color.set(p.plinth);
        if (matByName.mat_flask_glow) {
            matByName.mat_flask_glow.color.set(g);
            setDayEmissive(matByName.mat_flask_glow, g, 0.35);
            setNightEmissive(matByName.mat_flask_glow, g, 1.55);
        }
        if (matByName.mat_flask_temp_decal) {
            setDayEmissive(matByName.mat_flask_temp_decal, g, 0.35);
            setNightEmissive(matByName.mat_flask_temp_decal, g, 1.40);
        }
        if (matByName.mat_flask_plaque_decal) {
            setDayEmissive(matByName.mat_flask_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_flask_plaque_decal, g, 1.25);
        }
    });

    // ---- 1. Optional Commercial Showcase Pedestal & Spec Plaque ----
    if (L.hasPedestal) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinthBot * 0.94, 0],
            [L.rPlinthBot, 0.018 * S],
            [L.rPlinthBot, L.plinthH * 0.42],
            [L.rPlinthBot * 0.96, L.plinthH * 0.50],
            [L.rPlinthBot * 0.96, L.plinthH * 0.62],
            [L.rPlinthTop + 0.012 * S, L.plinthH * 0.86],
            [L.rPlinthTop, L.plinthH],
            [0, L.plinthH]
        ], 32);
        const plinth = markNamedPart(makeMesh('flask_showcase_plinth', plinthGeo, matPlinth));
        animGroup.add(plinth);

        const trayRingGeo = makeLatheProfile([
            [0, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.84, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.86, L.plinthH + 0.010 * S],
            [L.rPlinthTop * 0.78, L.plinthH + 0.012 * S],
            [L.rPlinthTop * 0.76, L.plinthH + 0.003 * S],
            [0, L.plinthH + 0.003 * S]
        ], 32);
        animGroup.add(makeMesh('flask_plinth_tray', trayRingGeo, matSteel));

        const ledRingGeo = new THREE.TorusGeometry(L.rPlinthBot * 0.968, 0.008 * S, 8, 32);
        const ledRing = makeMesh('flask_plinth_led_ring', ledRingGeo, matGlow, false);
        ledRing.rotation.x = Math.PI * 0.5;
        ledRing.position.set(0, L.plinthH * 0.56, 0);
        animGroup.add(ledRing);

        const footGeo = makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const foot = makeMesh(`flask_plinth_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(Math.cos(ang) * L.rPlinthBot * 0.78, 0.011 * S, Math.sin(ang) * L.rPlinthBot * 0.78);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'flask_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.082 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.005 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_flask_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('THERMO-V PRO', 32, 74, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(`${pal.label} · 24H COLD · 12H HOT`, 32, 122, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('flask_plaque_face', plaqueHousing, matPlaque, [0.236 * S, 0.060 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.baseY + L.bodyH * 0.56, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.010 * S, 8, 36);
        const orbitMesh = makeMesh('flask_showcase_orbit', orbitGeo, matSteel);
        orbitMesh.rotation.set(Math.PI * 0.44, 0, 0.22);
        ringPivot.add(orbitMesh);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringPivot, [L.rOrbit, 0.04 * S, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        corePivot.add(makeMesh('flask_orbit_thermal_bead_1', beadGeo, matGlow, false));
        const bead2 = makeMesh('flask_orbit_thermal_bead_2', beadGeo, matHardware, false);
        bead2.position.set(-L.rOrbit * 2, -0.08 * S, 0);
        corePivot.add(bead2);
    }

    // ---- 2. Vacuum Insulated Flask Body & Anti-Slip Silicone Boot ----
    const bootGeo = makeLatheProfile([
        [0, L.baseY],
        [L.rBody * 0.88, L.baseY],
        [L.rBoot, L.baseY + 0.022 * S],
        [L.rBoot, L.baseY + L.bootH * 0.85],
        [L.rBody + 0.003 * S, L.baseY + L.bootH],
        [0, L.baseY + L.bootH]
    ], 32);
    animGroup.add(markNamedPart(makeMesh('flask_silicone_boot', bootGeo, matRubber)));

    const bodyGeo = makeLatheProfile([
        [0, L.baseY + L.bootH - 0.014 * S],
        [L.rBody, L.baseY + L.bootH - 0.014 * S],
        [L.rBody, L.baseY + L.bodyH * 0.78],
        [L.rBody * 0.97, L.baseY + L.bodyH * 0.87],
        [L.rBody * 0.86, L.baseY + L.bodyH * 0.95],
        [L.rNeck + 0.012 * S, L.shoulderY],
        [L.rNeck, L.shoulderY + L.neckH],
        [0, L.shoulderY + L.neckH]
    ], 36);
    const bodyMesh = markNamedPart(makeMesh('flask_vacuum_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);

    const gripGeo = makeLatheProfile([
        [0, L.gripY0],
        [L.rBody + 0.002 * S, L.gripY0],
        [L.rBody + 0.007 * S, L.gripY0 + 0.016 * S],
        [L.rBody + 0.007 * S, L.gripY1 - 0.016 * S],
        [L.rBody + 0.002 * S, L.gripY1],
        [0, L.gripY1]
    ], 32);
    animGroup.add(markNamedPart(makeMesh('flask_grip_sleeve', gripGeo, matRubber)));

    const gripMidY = (L.gripY0 + L.gripY1) * 0.5;
    const gripLen = (L.gripY1 - L.gripY0) * 0.72;
    const fluteGeo = makeRoundedBox(0.016 * S, gripLen, 0.016 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const flute = makeMesh(`flask_grip_flute_${i + 1}`, fluteGeo, matRubber);
        flute.position.set(Math.sin(ang) * (L.rBody + 0.006 * S), gripMidY, Math.cos(ang) * (L.rBody + 0.006 * S));
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.shoulderY - 0.010 * S],
        [L.rNeck + 0.022 * S, L.shoulderY - 0.010 * S],
        [L.rNeck + 0.024 * S, L.shoulderY + 0.012 * S],
        [L.rNeck + 0.012 * S, L.shoulderY + 0.032 * S],
        [0, L.shoulderY + 0.032 * S]
    ], 32);
    animGroup.add(markNamedPart(makeMesh('flask_shoulder_collar', collarGeo, matSteel)));

    // Asymmetric side lanyard D-ring lug (+X shoulder)
    const lanyardLug = makeMesh('flask_lanyard_lug', makeRoundedBox(0.036 * S, 0.032 * S, 0.030 * S, 0.007 * S, 2, 2.4), matSteel);
    lanyardLug.position.set(L.rNeck + 0.018 * S, L.shoulderY + 0.006 * S, 0);
    const lanyardRing = makeMesh('flask_lanyard_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 18), matHardware);
    lanyardRing.rotation.y = Math.PI * 0.5;
    lanyardRing.position.set(L.rNeck + 0.040 * S, L.shoulderY - 0.008 * S, 0);
    animGroup.add(lanyardLug, lanyardRing);

    // ---- 3. Front Hero Brand Decal & Rear Volume Graduation Scale ----
    const matBrand = makeCanvasDecal('mat_flask_brand_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, 68, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 38, h * 0.38);
        ctx2d.lineTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5 + 38, h * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('THERMO-V', w * 0.5, h * 0.62, w - 48);
        ctx2d.fillStyle = 'rgba(255,255,255,0.82)';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('DOUBLE WALL VACUUM', w * 0.5, h * 0.74, w - 48);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(w * 0.28, h * 0.80, w * 0.44, 8);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('flask_front_brand_badge', bodyMesh, matBrand, [0.16 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.13 * flaskHeight * S], conformToSurface: 'auto', parent: animGroup
    });

    const rearSpine = makeMesh('flask_rear_spine', makeRoundedBox(0.056 * S, L.bodyH * 0.48, 0.022 * S, 0.008 * S, 2, 2.4), matSteel);
    rearSpine.position.set(0, L.baseY + L.bodyH * 0.50, -(L.rBody - 0.002 * S));
    animGroup.add(rearSpine);

    const matScaleDecal = makeCanvasDecal('mat_flask_scale_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D0D8E2';
        ctx2d.lineWidth = 4;
        const marks = ['750ml', '600ml', '450ml', '300ml', '150ml'];
        for (let i = 0; i < marks.length; i++) {
            const yy = 48 + i * 96;
            ctx2d.beginPath();
            ctx2d.moveTo(16, yy);
            ctx2d.lineTo(54, yy);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6EDF5';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.textAlign = 'right';
            ctx2d.fillText(marks[i], w - 14, yy + 8, w - 74);
        }
    }, { width: 160, height: 512, roughness: 0.34, metalness: 0.20, transparent: false });
    mountSurfaceDecal('flask_rear_volume_scale', rearSpine, matScaleDecal, [0.040 * S, L.bodyH * 0.40], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 4. Insulated Screw-Cap Collar, Knurling & Push Latch ----
    const capCollarGeo = makeLatheProfile([
        [0, L.capBaseY],
        [L.rCap, L.capBaseY],
        [L.rCap, L.capHingeY],
        [0, L.capHingeY]
    ], 32);
    animGroup.add(markNamedPart(makeMesh('flask_cap_collar', capCollarGeo, matRubber)));

    const knurlGeo = makeRoundedBox(0.012 * S, L.capCollarH * 0.72, 0.014 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        if (Math.abs(Math.sin(ang)) < 0.25) continue;
        const rib = makeMesh(`flask_cap_knurl_${i + 1}`, knurlGeo, matRubber);
        rib.position.set(Math.sin(ang) * (L.rCap + 0.003 * S), L.capBaseY + L.capCollarH * 0.50, Math.cos(ang) * (L.rCap + 0.003 * S));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    knurlGeo.dispose();

    const latchButton = markNamedPart(makeMesh('flask_latch_button', makeRoundedBox(0.056 * S, 0.044 * S, 0.032 * S, 0.009 * S, 2, 2.5), matHardware));
    latchButton.position.set(0, L.capBaseY + L.capCollarH * 0.56, L.rCap + 0.008 * S);
    const safetyLock = makeMesh('flask_safety_lock', makeRoundedBox(0.032 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4), matSteel);
    safetyLock.position.set(0, L.capBaseY + L.capCollarH * 0.24, L.rCap + 0.006 * S);
    animGroup.add(latchButton, safetyLock);

    // Rear hinge knuckle & pin
    const hingeBlock = makeMesh('flask_hinge_knuckle', makeRoundedBox(0.068 * S, 0.048 * S, 0.038 * S, 0.009 * S, 2, 2.4), matSteel);
    hingeBlock.position.set(0, L.capHingeY - 0.004 * S, -(L.rCap + 0.004 * S));
    const hingePin = makeMesh('flask_hinge_pin', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.082 * S, 8), matHardware);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.capHingeY, -(L.rCap + 0.008 * S));
    animGroup.add(hingeBlock, hingePin);

    // ---- 5. Hinged Flip-Top Smart Temp Lid (Zeroed lid_pivot) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.capHingeY, -(L.rCap + 0.008 * S)], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [0, 0, 0], pos: [0, 0, L.rCap + 0.008 * S] });

    const gasketGeo = new THREE.TorusGeometry(L.rCap * 0.94, 0.007 * S, 8, 28);
    const gasket = makeMesh('flask_lid_gasket', gasketGeo, matSteel);
    gasket.rotation.x = Math.PI * 0.5;
    gasket.position.set(0, 0.004 * S, 0);
    lidOffset.add(gasket);

    const lidDomeGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rCap, 0.004 * S],
        [L.rCap, L.capDomeH * 0.52],
        [L.rCap * 0.90, L.capDomeH * 0.88],
        [L.rCap * 0.78, L.capDomeH],
        [0, L.capDomeH]
    ], 32);
    const lidDome = markNamedPart(makeMesh('flask_lid_dome', lidDomeGeo, matRubber));
    lidOffset.add(lidDome);

    const dialBezelGeo = new THREE.TorusGeometry(L.rCap * 0.68, 0.009 * S, 8, 28);
    const dialBezel = makeMesh('flask_temp_dial_bezel', dialBezelGeo, matSteel);
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(0, L.capDomeH + 0.001 * S, 0);
    lidOffset.add(dialBezel);

    const matTempDial = makeCanvasDecal('mat_flask_temp_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('68°C', w * 0.5, h * 0.56, w * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('VACUUM LOCK', w * 0.5, h * 0.72, w * 0.64);
    }, {
        width: 384, height: 384, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const dialDiam = L.rCap * 0.78 * 2 * 0.84;
    mountSurfaceDecal('flask_temp_dial_face', lidDome, matTempDial, [dialDiam, dialDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
    });

    const dialLensGeo = new THREE.CylinderGeometry(L.rCap * 0.64, L.rCap * 0.66, 0.007 * S, 24);
    const dialLens = makeMesh('flask_temp_dial_lens', dialLensGeo, matGlass, false);
    dialLens.position.set(0, L.capDomeH + 0.007 * S, 0);
    lidOffset.add(dialLens);

    // ---- 6. Optional Articulated Carry Loop Handle (Zeroed handle_pivot) ----
    if (L.hasCarryLoop) {
        const handleY = L.capBaseY + L.capCollarH * 0.66;
        const lugGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.4);
        const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.018 * S, 8);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const lug = makeMesh(`flask_handle_lug_${side}`, lugGeo, matSteel);
            lug.position.set(sx * (L.rCap + 0.006 * S), handleY, 0);
            const bolt = makeMesh(`flask_handle_bolt_${side}`, boltGeo, matHardware);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.rCap + 0.020 * S), handleY, 0);
            animGroup.add(lug, bolt);
        }
        lugGeo.dispose();
        boltGeo.dispose();

        const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, handleY, 0], {
            role: 'carry_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 95] }
        }));
        const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [-0.36, 0, 0], pos: [0, 0, 0] });

        const archSpan = L.rCap + 0.018 * S;
        const archH = 0.165 * S;
        const archPts = [];
        for (let i = 0; i <= 14; i++) {
            const t = i / 14;
            const ang = Math.PI * (1 - t);
            archPts.push([Math.cos(ang) * archSpan, Math.sin(ang) * archH, 0]);
        }
        const loopGeo = makeTaperedTube(archPts, 0.014 * S, 22, 10, {
            profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true
        });
        handleOffset.add(markNamedPart(makeMesh('flask_carry_loop', loopGeo, matSteel)));

        const gripPad = makeMesh('flask_carry_grip_pad', makeRoundedBox(0.115 * S, 0.028 * S, 0.036 * S, 0.010 * S, 2, 2.5), matRubber);
        gripPad.position.set(0, archH, 0);
        handleOffset.add(gripPad);
    }

    // ---- 7. Standard Sockets & Colliders ----
    const topAnchorY = L.capHingeY + L.capDomeH + (L.hasCarryLoop ? 0.18 * S : 0.10 * S);
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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