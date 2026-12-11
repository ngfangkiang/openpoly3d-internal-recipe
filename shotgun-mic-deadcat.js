// Asset: shotgun_mic_deadcat | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Shotgun Microphone with Furry Deadcat Windmuff, Dual-Lyre Shock Mount & Studio Plinth
export const meta = {
    id: 'shotgun_mic_deadcat',
    name: 'Shotgun Mic Deadcat',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_capture', 'tilting_mount'],
    sceneTags: ['microphone', 'deadcat', 'windscreen', 'audio', 'studio', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_charcoal', options: ['studio_charcoal', 'arctic_silver', 'broadcast_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        furLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.10 },
        hasShockMount: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Charcoal Hero', values: { colorway: 'studio_charcoal', accentColor: '', furLength: 1.05, hasShockMount: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cold-Shoe Kit', values: { colorway: 'arctic_silver', accentColor: '', furLength: 0.85, hasShockMount: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Broadcast Plush Max', values: { colorway: 'broadcast_cobalt', accentColor: '', furLength: 1.25, hasShockMount: true, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'On-Air Night Session', values: { colorway: 'studio_charcoal', accentColor: '#FF3B6B', furLength: 1.15, hasShockMount: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desktop Tripod Rig', values: { colorway: 'arctic_silver', accentColor: '#00E5FF', furLength: 0.95, hasShockMount: true, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_boom_arm_rig', 'wireless_lavalier_kit', 'audio_interface_console', 'studio_monitor_headphones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_charcoal', 'arctic_silver', 'broadcast_cobalt'], 'studio_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const furLength = clamp(options.furLength, 0.85, 1.25, 1.05);
    const hasShockMount = options.hasShockMount !== undefined ? Boolean(options.hasShockMount) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, furLength, hasShockMount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        studio_charcoal: { furBase: '#5A606B', furTip: '#9BA3B0', barrel: '#2B3038', brass: '#D4A24C', rubber: '#22262D', lyre: '#C93B4B', glow: '#FF3B6B' },
        arctic_silver: { furBase: '#A9B2BE', furTip: '#E5ECF4', barrel: '#3C4450', brass: '#C8D2DC', rubber: '#282E36', lyre: '#2F6FD6', glow: '#00E5FF' },
        broadcast_cobalt: { furBase: '#485264', furTip: '#8A9BB5', barrel: '#233046', brass: '#D4A24C', rubber: '#1F242C', lyre: '#E07A2E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S, furLength, hasShockMount, hasPedestal,
        plinthW: 0.64 * S, plinthH: 0.14 * S, plinthD: 0.54 * S, footH: 0.024 * S,
        knuckleY: hasPedestal ? 0.39 * S : 0.25 * S,
        micLocalY: hasShockMount ? 0.18 * S : 0.105 * S,
        rBarrel: 0.056 * S, barrelLen: 0.44 * S, barrelRearZ: -0.42 * S,
        rFur: 0.112 * furLength * S, furLen: 0.54 * S, furCenterZ: 0.19 * S,
        lyreSpanX: 0.105 * S
    });

    const matFurBase = makeMat('mat_deadcat_fur_base', 'cloth_accent', { color: pal.furBase, roughness: 0.91, metalness: 0.0, microKind: 'cloth_fold' });
    const matFurTip = makeMat('mat_deadcat_fur_tip', 'cloth_accent', { color: pal.furTip, roughness: 0.89, metalness: 0.0, microKind: 'cloth_fold' });
    const matBarrel = makeMat('mat_mic_barrel', 'primary_surface', { color: pal.barrel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal' });
    const matKnurl = makeMat('mat_mic_knurl', 'secondary_trim', { color: pal.barrel, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip' });
    const matBrass = makeMat('mat_mic_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.85, metalness: 0.04, microKind: 'rubber' });
    const matLyre = makeMat('mat_shock_lyre', 'secondary_trim', { color: pal.lyre, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.45 });
    const matGlow = makeMat('mat_mic_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deadcat_fur_base) matByName.mat_deadcat_fur_base.color.set(p.furBase);
        if (matByName.mat_deadcat_fur_tip) matByName.mat_deadcat_fur_tip.color.set(p.furTip);
        if (matByName.mat_mic_barrel) matByName.mat_mic_barrel.color.set(p.barrel);
        if (matByName.mat_mic_knurl) matByName.mat_mic_knurl.color.set(p.barrel);
        if (matByName.mat_mic_hardware) matByName.mat_mic_hardware.color.set(p.brass);
        if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
        if (matByName.mat_shock_lyre) matByName.mat_shock_lyre.color.set(p.lyre);
        if (matByName.mat_mic_status_led) {
            matByName.mat_mic_status_led.color.set(g);
            setDayEmissive(matByName.mat_mic_status_led, g, 0.35);
            setNightEmissive(matByName.mat_mic_status_led, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinthY = L.plinthH * 0.5 + L.footH * 0.5;
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matRubber));
        plinth.position.set(0, plinthY, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh('showcase_plinth_trim', makeRoundedBox(L.plinthW - 0.04 * S, 0.018 * S, L.plinthD - 0.04 * S, 0.008 * S, 2, 2.6), matBarrel);
        plinthTrim.position.set(0, plinthY + L.plinthH * 0.5 + 0.003 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matBarrel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_deadcat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('PRO-DC1 WINDMUFF', 28, 62, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('48V  SUPER-CARDIOID  -38dB WIND', 28, 104, w - 160);
            const bars = [18, 34, 52, 28, 60, 44, 24, 38];
            for (let i = 0; i < bars.length; i++) {
                ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#8FA3B8';
                ctx2d.fillRect(w - 122 + i * 12, 128 - bars[i], 7, bars[i]);
            }
        }, { width: 512, height: 150, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPortBay = makeMesh('plinth_rear_port_bay', makeRecessedPanel(0.24 * S, 0.072 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S), matBarrel);
        rearPortBay.rotation.y = Math.PI;
        rearPortBay.position.set(0, plinthY, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearPortBay);

        const stemBotY = plinthY + L.plinthH * 0.5;
        const stemH = L.knuckleY - stemBotY + 0.02 * S;
        const stemGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.024 * S], [0.032 * S, 0.044 * S], [0.028 * S, stemH - 0.02 * S], [0.042 * S, stemH], [0, stemH]], 14);
        const stemMesh = markNamedPart(makeMesh('showcase_riser_stem', stemGeo, matBarrel));
        stemMesh.position.set(0, stemBotY - 0.008 * S, -0.04 * S);
        animGroup.add(stemMesh);
        stemGeo.dispose();

        const collarRing = makeMesh('showcase_stem_brass_collar', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0, 0.022 * S]], 14), matBrass);
        collarRing.position.set(0, stemBotY + 0.02 * S, -0.04 * S);
        animGroup.add(collarRing);
    } else {
        const hubY = L.knuckleY - 0.09 * S;
        const shoeHub = markNamedPart(makeMesh('cold_shoe_hub', makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 2, 2.5), matBarrel));
        shoeHub.position.set(0, hubY, -0.04 * S);
        const shoeNut = makeMesh('cold_shoe_lock_nut', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]], 12), matBrass);
        shoeNut.position.set(0, hubY + 0.022 * S, -0.04 * S);
        const riserPost = makeMesh('cold_shoe_riser', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.085 * S], [0, 0.085 * S]], 10), matBarrel);
        riserPost.position.set(0, hubY + 0.02 * S, -0.04 * S);
        animGroup.add(shoeHub, shoeNut, riserPost);

        const tipGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const fx = Math.cos(ang) * 0.20 * S;
            const fz = -0.04 * S + Math.sin(ang) * 0.20 * S;
            makeStrutBetween(`tripod_leg_${i + 1}`, [0, hubY - 0.01 * S, -0.04 * S], [fx, 0.018 * S, fz], [0.018 * S, 0.013 * S], matBarrel, { parent: animGroup, embed: 0.012 * S });
            const footTip = makeMesh(`tripod_foot_${i + 1}`, tipGeo, matRubber);
            footTip.position.set(fx, 0.018 * S, fz);
            animGroup.add(footTip);
        }
        tipGeo.dispose();
    }

    const tiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', animGroup, [0, L.knuckleY, -0.04 * S], {
        role: 'mic_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));

    const knuckleBody = markNamedPart(makeMesh('mount_knuckle_yoke', makeRoundedBox(0.088 * S, 0.072 * S, 0.082 * S, 0.014 * S, 2, 2.5), matBarrel));
    tiltPivot.add(knuckleBody);

    const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0.036 * S, 0.028 * S], [0.036 * S, 0.056 * S], [0.028 * S, 0.062 * S], [0, 0.062 * S]], 12);
    const thumbKnob = makeMesh('mount_tension_knob', knobGeo, matBrass);
    thumbKnob.rotation.z = -Math.PI * 0.5;
    thumbKnob.position.set(0.038 * S, 0, 0);
    tiltPivot.add(thumbKnob);
    knobGeo.dispose();

    if (hasShockMount) {
        const railY = 0.056 * S;
        const shockRail = markNamedPart(makeMesh('shock_mount_rail', makeRoundedBox(0.068 * S, 0.034 * S, 0.28 * S, 0.010 * S, 2, 2.5), matBarrel));
        shockRail.position.set(0, railY, -0.09 * S);
        const railBridge = makeMesh('shock_rail_bridge', makeRoundedBox(0.054 * S, 0.048 * S, 0.062 * S, 0.008 * S, 1, 2.5), matBarrel);
        railBridge.position.set(0, 0.028 * S, 0);
        tiltPivot.add(shockRail, railBridge);

        const lyreZList = [-0.01 * S, -0.18 * S];
        for (let i = 0; i < lyreZList.length; i++) {
            const lz = lyreZList[i];
            const tag = i === 0 ? 'front' : 'rear';
            for (const sgn of [-1, 1]) {
                const side = sgn > 0 ? 'l' : 'r';
                const archPts = [
                    [sgn * 0.020 * S, railY + 0.006 * S, lz],
                    [sgn * L.lyreSpanX, railY + 0.048 * S, lz],
                    [sgn * (L.lyreSpanX * 1.04), L.micLocalY - 0.025 * S, lz],
                    [sgn * (L.rBarrel + 0.012 * S), L.micLocalY - 0.010 * S, lz]
                ];
                const lyreGeo = makeTaperedTube(archPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.011 * S], 14, 8, { profile: 'strap', aspect: 1.65, widthHint: [0, 0, 1] });
                tiltPivot.add(makeMesh(`shock_lyre_${tag}_${side}`, lyreGeo, matLyre));
            }
            const cradle = makeMesh(`shock_cradle_${tag}`, makeRoundedBox(L.rBarrel * 2.28, 0.044 * S, 0.046 * S, 0.014 * S, 2, 2.5), matRubber);
            cradle.position.set(0, L.micLocalY - L.rBarrel + 0.012 * S, lz);
            tiltPivot.add(cradle);
        }

        const coilPts = [
            [0, L.micLocalY - 0.006 * S, L.barrelRearZ - 0.018 * S],
            [0.018 * S, L.micLocalY - 0.025 * S, L.barrelRearZ - 0.068 * S],
            [0.056 * S, L.micLocalY - 0.062 * S, L.barrelRearZ - 0.055 * S],
            [0.072 * S, L.micLocalY - 0.095 * S, L.barrelRearZ + 0.025 * S],
            [0.058 * S, railY + 0.018 * S, -0.30 * S],
            [0.024 * S, railY, -0.21 * S]
        ];
        const cableMesh = markNamedPart(makeMesh('trs_coiled_cable', makeTaperedTube(coilPts, 0.0085 * S, 24, 8), matRubber));
        const trsPlug = makeMesh('trs_plug_boot', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0.011 * S, 0.044 * S], [0, 0.044 * S]], 10), matBrass);
        trsPlug.rotation.x = -Math.PI * 0.5;
        trsPlug.position.set(0, L.micLocalY - 0.006 * S, L.barrelRearZ + 0.008 * S);
        tiltPivot.add(cableMesh, trsPlug);
    } else {
        const directStem = makeMesh('direct_clamp_stem', makeRoundedBox(0.052 * S, L.micLocalY - L.rBarrel + 0.025 * S, 0.088 * S, 0.010 * S, 2, 2.5), matBarrel);
        directStem.position.set(0, (L.micLocalY - L.rBarrel) * 0.5 + 0.008 * S, -0.08 * S);
        const directCradle = markNamedPart(makeMesh('direct_mic_clamp', makeRoundedBox(L.rBarrel * 2.26, 0.052 * S, 0.11 * S, 0.016 * S, 2, 2.5), matRubber));
        directCradle.position.set(0, L.micLocalY - L.rBarrel + 0.012 * S, -0.08 * S);
        tiltPivot.add(directStem, directCradle);
    }

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.88, 0], [L.rBarrel, 0.016 * S], [L.rBarrel, L.barrelLen - 0.018 * S],
        [L.rBarrel * 0.92, L.barrelLen], [0, L.barrelLen]
    ], 18);
    const barrelMesh = markNamedPart(makeMesh('shotgun_mic_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.micLocalY, L.barrelRearZ);
    tiltPivot.add(barrelMesh);
    barrelGeo.dispose();

    const knurlGeo = makeLatheProfile([[0, 0], [L.rBarrel + 0.006 * S, 0], [L.rBarrel + 0.006 * S, 0.062 * S], [0, 0.062 * S]], 16);
    const knurlMesh = makeMesh('mic_knurled_grip', knurlGeo, matKnurl);
    knurlMesh.rotation.x = Math.PI * 0.5;
    knurlMesh.position.set(0, L.micLocalY, -0.18 * S);
    tiltPivot.add(knurlMesh);
    knurlGeo.dispose();

    const brassBandGeo = makeLatheProfile([[0, 0], [L.rBarrel + 0.008 * S, 0], [L.rBarrel + 0.008 * S, 0.018 * S], [0, 0.018 * S]], 16);
    const brassBand = makeMesh('mic_brass_accent_ring', brassBandGeo, matBrass);
    brassBand.rotation.x = Math.PI * 0.5;
    brassBand.position.set(0, L.micLocalY, -0.112 * S);
    tiltPivot.add(brassBand);
    brassBandGeo.dispose();

    const cinchGeo = makeLatheProfile([
        [0, 0], [L.rBarrel + 0.012 * S, 0], [L.rBarrel + 0.028 * S, 0.022 * S],
        [L.rFur * 0.72, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const cinchCollar = markNamedPart(makeMesh('deadcat_elastic_collar', cinchGeo, matRubber));
    cinchCollar.rotation.x = Math.PI * 0.5;
    cinchCollar.position.set(0, L.micLocalY, -0.095 * S);
    tiltPivot.add(cinchCollar);
    cinchGeo.dispose();

    const cordToggle = makeMesh('deadcat_cord_lock', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    cordToggle.position.set(0, L.micLocalY - L.rBarrel - 0.018 * S, -0.075 * S);
    tiltPivot.add(cordToggle);

    const ctrlBay = markNamedPart(makeMesh('mic_control_bay', makeRecessedPanel(0.044 * S, 0.016 * S, 0.11 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' }), matRubber));
    ctrlBay.position.set(0, L.micLocalY + L.rBarrel - 0.004 * S, -0.255 * S);
    tiltPivot.add(ctrlBay);

    for (let i = 0; i < 2; i++) {
        const sw = makeMesh(`mic_gain_switch_${i + 1}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), i === 0 ? matBrass : matLyre);
        sw.position.set(0, L.micLocalY + L.rBarrel + 0.006 * S, -0.232 * S - i * 0.044 * S);
        tiltPivot.add(sw);
    }

    const sideBadge = makeMesh('mic_side_spec_plate', makeRoundedBox(0.012 * S, 0.042 * S, 0.115 * S, 0.004 * S, 1, 2.6), matBarrel);
    sideBadge.position.set(L.rBarrel + 0.001 * S, L.micLocalY, -0.255 * S);
    tiltPivot.add(sideBadge);
    const matSideBadge = makeCanvasDecal('mat_mic_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('OP3D PRO', 16, 42, w - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(16, 56, w - 32, 8);
    }, { width: 256, height: 80, transparent: false });
    mountSurfaceDecal('mic_side_spec_decal', sideBadge, matSideBadge, [0.095 * S, 0.032 * S], { face: '+x', surfaceOffset: 0.0035 * S, parent: tiltPivot });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tiltPivot, [0, L.micLocalY, -0.345 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = new THREE.TorusGeometry(L.rBarrel + 0.004 * S, 0.008 * S, 8, 20);
    corePivot.add(makeMesh('mic_phantom_led_ring', ledRingGeo, matGlow, false));
    ledRingGeo.dispose();

    const xlrHousing = markNamedPart(makeMesh('mic_xlr_rear_cap', makeRecessedPanel(L.rBarrel * 1.48, L.rBarrel * 1.48, 0.034 * S, 0.014 * S, 0.020 * S, 0.005 * S), matRubber));
    xlrHousing.rotation.y = Math.PI;
    xlrHousing.position.set(0, L.micLocalY, L.barrelRearZ + 0.004 * S);
    tiltPivot.add(xlrHousing);

    const pinGeo = makeLatheProfile([[0, 0], [0.0055 * S, 0], [0.0055 * S, 0.022 * S], [0, 0.024 * S]], 6);
    const pinOffsets = [[-0.016 * S, 0.010 * S], [0.016 * S, 0.010 * S], [0, -0.014 * S]];
    for (let i = 0; i < pinOffsets.length; i++) {
        const pin = makeMesh(`mic_xlr_pin_${i + 1}`, pinGeo, matBrass);
        pin.rotation.x = -Math.PI * 0.5;
        pin.position.set(pinOffsets[i][0], L.micLocalY + pinOffsets[i][1], L.barrelRearZ + 0.012 * S);
        tiltPivot.add(pin);
    }
    pinGeo.dispose();

    const furBodyGeo = makeSmoothBlob(L.rFur, {
        wSeg: 18, hSeg: 14, amp: 0.095, freq: 3.4,
        scaleX: 1.0, scaleY: 1.02, scaleZ: (L.furLen * 0.5) / L.rFur, seed: 42
    });
    const furBody = markNamedPart(makeMesh('deadcat_fur_body', furBodyGeo, matFurBase));
    furBody.position.set(0, L.micLocalY, L.furCenterZ);
    tiltPivot.add(furBody);

    const tuftLen = 0.072 * furLength * S;
    const rTuft = 0.026 * furLength * S;
    const tuftGeo = makeLatheProfile([
        [0, 0], [rTuft * 0.85, tuftLen * 0.14], [rTuft, tuftLen * 0.36],
        [rTuft * 0.62, tuftLen * 0.72], [0, tuftLen]
    ], 6);

    const ringSpecs = [
        { z: L.furCenterZ - L.furLen * 0.34, count: 6, radFactor: 0.82, sweep: -0.58 },
        { z: L.furCenterZ - L.furLen * 0.12, count: 7, radFactor: 0.92, sweep: -0.52 },
        { z: L.furCenterZ + L.furLen * 0.12, count: 7, radFactor: 0.92, sweep: -0.46 },
        { z: L.furCenterZ + L.furLen * 0.32, count: 6, radFactor: 0.78, sweep: -0.35 }
    ];
    let tuftIdx = 0;
    for (let r = 0; r < ringSpecs.length; r++) {
        const rs = ringSpecs[r];
        for (let k = 0; k < rs.count; k++) {
            const ang = (k / rs.count) * Math.PI * 2 + r * 0.45 + (rand() - 0.5) * 0.14;
            const rEmbed = L.rFur * rs.radFactor - 0.018 * S;
            const tx = Math.cos(ang) * rEmbed;
            const ty = L.micLocalY + Math.sin(ang) * rEmbed;
            const tz = rs.z + (rand() - 0.5) * 0.022 * S;
            const tuft = makeMesh(`deadcat_fur_tuft_${++tuftIdx}`, tuftGeo, tuftIdx % 2 === 0 ? matFurTip : matFurBase);
            tuft.position.set(tx, ty, tz);
            tuft.lookAt(tx * 2.4, ty + Math.sin(ang) * 0.14 * S, tz + rs.sweep * 0.16 * S);
            tuft.rotateX(Math.PI * 0.5);
            tuft.scale.setScalar(0.88 + rand() * 0.24);
            tiltPivot.add(tuft);
        }
    }

    const noseAngles = [0, 1.57, 3.14, 4.71];
    for (let i = 0; i < noseAngles.length; i++) {
        const a = noseAngles[i] + 0.38;
        const nTuft = makeMesh(`deadcat_nose_tuft_${i + 1}`, tuftGeo, i % 2 === 0 ? matFurTip : matFurBase);
        nTuft.position.set(Math.cos(a) * L.rFur * 0.36, L.micLocalY + Math.sin(a) * L.rFur * 0.36, L.furCenterZ + L.furLen * 0.44);
        nTuft.rotation.set(Math.PI * 0.42 + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, a - Math.PI * 0.5);
        tiltPivot.add(nTuft);
    }
    tuftGeo.dispose();

    const labelY = L.knuckleY + L.micLocalY + L.rFur + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0.08 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_deadcat_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}