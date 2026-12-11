// Asset: medical_otoscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Clinical Diagnostic Otoscope

export const meta = {
    id: 'medical_otoscope',
    name: 'Clinical Diagnostic Otoscope',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_diagnostic', 'swivel_lens'],
    sceneTags: ['medical', 'otoscope', 'clinical', 'clinic', 'diagnostic', 'science', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_teal', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        speculumSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasPneumaticPort: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Docked', values: { colorway: 'clinical_white', accentColor: '', speculumSize: 1.0, hasChargingDock: true, hasPneumaticPort: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pediatric Pocket Unit', values: { colorway: 'surgical_teal', accentColor: '', speculumSize: 0.75, hasChargingDock: false, hasPneumaticPort: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro ENT Diagnostic Station', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', speculumSize: 1.25, hasChargingDock: true, hasPneumaticPort: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Active Fiber-Optic Exam', values: { colorway: 'clinical_white', accentColor: '#00E5FF', speculumSize: 1.05, hasChargingDock: true, hasPneumaticPort: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Pneumatic Unit', values: { colorway: 'surgical_teal', accentColor: '#3FB950', speculumSize: 1.10, hasChargingDock: false, hasPneumaticPort: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['digital_stethoscope', 'medical_reflex_hammer', 'clinical_thermometer_gun', 'laboratory_microscope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'obsidian_pro'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const speculumSize = clamp(options.speculumSize, 0.75, 1.30, 1.0);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasPneumaticPort = options.hasPneumaticPort !== undefined ? Boolean(options.hasPneumaticPort) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, speculumSize, hasChargingDock, hasPneumaticPort, nightMode, scale: S });

    const PALETTES = {
        clinical_white: { enamel: '#EEF3F7', grip: '#2D3540', dock: '#DCE4EC', rubber: '#262C34', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', spareA: '#3B8C5A', spareB: '#2F6FD6', spareC: '#D4A24C' },
        surgical_teal: { enamel: '#2E8B8B', grip: '#222D33', dock: '#D5E6E6', rubber: '#1F262C', steel: '#C2CDD8', brass: '#D4A24C', glow: '#3FB950', spareA: '#2F6FD6', spareB: '#D4A24C', spareC: '#C93B4B' },
        obsidian_pro: { enamel: '#2A3038', grip: '#1A1F26', dock: '#323944', rubber: '#181C22', steel: '#B0BCC8', brass: '#E0AE52', glow: '#00E5FF', spareA: '#00A8C6', spareB: '#3B8C5A', spareC: '#E0AE52' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.62 * S,
        plinthH: 0.14 * S,
        plinthD: 0.48 * S,
        footH: 0.024 * S,
        plinthTopY: (0.14 + 0.024) * S,
        handleX: hasChargingDock ? -0.08 * S : 0,
        handleBaseY: hasChargingDock ? 0.155 * S : 0,
        rHandle: 0.074 * S,
        handleH: 0.62 * S,
        rRheostat: 0.084 * S,
        rheostatH: 0.082 * S,
        rNeck: 0.052 * S,
        neckH: 0.085 * S,
        headW: 0.165 * S,
        headH: 0.175 * S,
        headD: 0.185 * S,
        rSpecBase: 0.068 * S,
        rSpecTip: 0.022 * S * clamp(speculumSize, 0.80, 1.20, 1.0),
        specLen: 0.28 * S * speculumSize,
        rLens: 0.068 * S,
        rCradle: 0.112 * S,
        cradleH: 0.11 * S,
        rackX: 0.17 * S,
        rBulb: 0.058 * S
    });

    const matEnamel = makeMat('mat_oto_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.16
    });
    const matDock = makeMat('mat_oto_dock', 'primary_surface', {
        color: pal.dock, roughness: 0.42, metalness: 0.05, hdrClearcoat: 0.45
    });
    const matGrip = makeMat('mat_oto_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_oto_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_oto_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_oto_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_oto_glass', 'glass_clear', {
        color: '#BCE8F7', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_oto_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matSpareA = makeMat('mat_oto_spare_a', 'cloth_accent', { color: pal.spareA, roughness: 0.48, metalness: 0.04 });
    const matSpareB = makeMat('mat_oto_spare_b', 'cloth_accent', { color: pal.spareB, roughness: 0.48, metalness: 0.04 });
    const matSpareC = makeMat('mat_oto_spare_c', 'cloth_accent', { color: pal.spareC, roughness: 0.48, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oto_enamel) matByName.mat_oto_enamel.color.set(p.enamel);
        if (matByName.mat_oto_dock) matByName.mat_oto_dock.color.set(p.dock);
        if (matByName.mat_oto_grip) matByName.mat_oto_grip.color.set(p.grip);
        if (matByName.mat_oto_rubber) matByName.mat_oto_rubber.color.set(p.rubber);
        if (matByName.mat_oto_steel) matByName.mat_oto_steel.color.set(p.steel);
        if (matByName.mat_oto_brass) matByName.mat_oto_brass.color.set(p.brass);
        if (matByName.mat_oto_spare_a) matByName.mat_oto_spare_a.color.set(p.spareA);
        if (matByName.mat_oto_spare_b) matByName.mat_oto_spare_b.color.set(p.spareB);
        if (matByName.mat_oto_spare_c) matByName.mat_oto_spare_c.color.set(p.spareC);
        if (matByName.mat_oto_led) {
            matByName.mat_oto_led.color.set(g);
            setDayEmissive(matByName.mat_oto_led, g, 0.35);
            setNightEmissive(matByName.mat_oto_led, g, 1.65);
        }
        if (matByName.mat_oto_plaque_decal) {
            setDayEmissive(matByName.mat_oto_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_oto_plaque_decal, g, 1.20);
        }
    });

    // --- 1. Optional Desktop Charging Dock & Spare Specula Rack ---
    if (hasChargingDock) {
        const dockGroup = makeGroup('oto_charging_dock');
        animGroup.add(dockGroup);

        const plinth = markNamedPart(makeMesh(
            'oto_dock_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matDock
        ));
        plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
        dockGroup.add(plinth);

        const footGeo = makeRoundedBox(0.092 * S, L.footH + 0.012 * S, 0.092 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`oto_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.38), (L.footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.36));
                dockGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockTrim = makeMesh(
            'oto_dock_trim_band',
            makeRoundedBox(L.plinthW + 0.010 * S, 0.022 * S, L.plinthD + 0.010 * S, 0.028 * S, 2, 2.55),
            matSteel
        );
        dockTrim.position.set(0, L.footH + L.plinthH * 0.28, 0);
        dockGroup.add(dockTrim);

        const rearUsbBay = makeMesh(
            'oto_dock_rear_port',
            makeRecessedPanel(0.16 * S, 0.062 * S, 0.036 * S, 0.016 * S, 0.020 * S, 0.005 * S),
            matGrip
        );
        rearUsbBay.rotation.y = Math.PI;
        rearUsbBay.position.set(0, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 + 0.010 * S);
        dockGroup.add(rearUsbBay);

        const plaqueHousing = markNamedPart(makeMesh(
            'oto_dock_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.55),
            matGrip
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.004 * S, 0], dockGroup);

        const matPlaque = makeCanvasDecal('mat_oto_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F2FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('OTOSCOPE LED 3.5V', 28, 62, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(28, 86, 86, 22);
            ctx2d.fillRect(126, 86, 86, 22);
            ctx2d.fillRect(224, 86, 86, 22);
            ctx2d.fillStyle = '#5D7082';
            ctx2d.fillRect(322, 86, 62, 22);
            ctx2d.fillStyle = '#A8BACB';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('CHG', 402, 106, 84);
        }, {
            width: 512, height: 140,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('oto_dock_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: dockGroup
        });

        // Charging Cradle Cup on left side of plinth
        const cradleProfile = [
            [0, 0],
            [L.rCradle * 1.08, 0],
            [L.rCradle * 1.12, 0.025 * S],
            [L.rCradle * 0.98, L.cradleH * 0.85],
            [L.rCradle * 0.92, L.cradleH],
            [L.rHandle + 0.008 * S, L.cradleH],
            [L.rHandle + 0.004 * S, 0.022 * S],
            [0, 0.022 * S]
        ];
        const cradleCup = markNamedPart(makeMesh('oto_charging_cradle', makeLatheProfile(cradleProfile, 24), matGrip));
        cradleCup.position.set(L.handleX, L.plinthTopY - 0.024 * S, 0);
        dockGroup.add(cradleCup);

        const cradleRingGeo = new THREE.TorusGeometry(L.rCradle * 0.95, 0.009 * S, 8, 24);
        const cradleLedRing = makeMesh('oto_cradle_led_ring', cradleRingGeo, matLed, false);
        cradleLedRing.rotation.x = Math.PI * 0.5;
        cradleLedRing.position.set(L.handleX, L.plinthTopY + L.cradleH - 0.028 * S, 0);
        dockGroup.add(cradleLedRing);
        cradleRingGeo.dispose();

        // Asymmetric Spare Speculum Dispenser Rack on right side of plinth
        const rackBase = markNamedPart(makeMesh(
            'oto_speculum_rack_base',
            makeRoundedBox(0.16 * S, 0.036 * S, 0.30 * S, 0.014 * S, 2, 2.5),
            matGrip
        ));
        rackBase.position.set(L.rackX, L.plinthTopY - 0.004 * S, -0.01 * S);
        dockGroup.add(rackBase);

        const spareConfigs = [
            { z: -0.095 * S, rBot: 0.034 * S, rTop: 0.011 * S, h: 0.105 * S, mat: matSpareA, id: 's' },
            { z: 0.000 * S, rBot: 0.038 * S, rTop: 0.014 * S, h: 0.120 * S, mat: matSpareB, id: 'm' },
            { z: 0.095 * S, rBot: 0.042 * S, rTop: 0.017 * S, h: 0.135 * S, mat: matSpareC, id: 'l' }
        ];
        for (const sp of spareConfigs) {
            const pegGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.008 * S, sp.h * 0.55], [0, sp.h * 0.55]], 10);
            const peg = makeMesh(`oto_spare_peg_${sp.id}`, pegGeo, matSteel);
            peg.position.set(L.rackX, L.plinthTopY + 0.005 * S, sp.z - 0.01 * S);
            dockGroup.add(peg);
            pegGeo.dispose();

            const coneProfile = [
                [0, 0],
                [sp.rBot * 1.12, 0],
                [sp.rBot * 1.12, 0.016 * S],
                [sp.rBot, 0.022 * S],
                [sp.rTop, sp.h],
                [0, sp.h]
            ];
            const spareCone = makeMesh(`oto_spare_speculum_${sp.id}`, makeLatheProfile(coneProfile, 16), sp.mat);
            spareCone.position.set(L.rackX, L.plinthTopY + 0.012 * S, sp.z - 0.01 * S);
            dockGroup.add(spareCone);
        }

        addAutoCollider(plinth, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // --- 2. Otoscope Main Instrument Assembly ---
    const otoGroup = makeGroup('oto_instrument_root');
    otoGroup.position.set(L.handleX, L.handleBaseY, 0);
    animGroup.add(otoGroup);

    // 2A. Bottom Battery Cap & Charging Contact Ring
    const capH = 0.072 * S;
    const capProfile = [
        [0, 0],
        [L.rHandle * 0.86, 0],
        [L.rHandle * 0.98, 0.014 * S],
        [L.rHandle * 1.03, capH * 0.55],
        [L.rHandle * 0.96, capH],
        [0, capH]
    ];
    const batteryCap = markNamedPart(makeMesh('oto_battery_cap', makeLatheProfile(capProfile, 24), matSteel));
    otoGroup.add(batteryCap);

    const contactGeo = new THREE.TorusGeometry(L.rHandle * 0.72, 0.008 * S, 8, 20);
    const contactRing = makeMesh('oto_battery_contact_ring', contactGeo, matBrass);
    contactRing.rotation.x = Math.PI * 0.5;
    contactRing.position.set(0, 0.008 * S, 0);
    otoGroup.add(contactRing);
    contactGeo.dispose();

    // 2B. Ergonomic Main Handle Cylinder + Grip Flutes + Front Badge + Rear Pocket Clip
    const handleStartY = capH - 0.012 * S;
    const handleProfile = [
        [0, 0],
        [L.rHandle * 0.96, 0],
        [L.rHandle * 1.02, L.handleH * 0.14],
        [L.rHandle * 1.00, L.handleH * 0.50],
        [L.rHandle * 1.04, L.handleH * 0.86],
        [L.rHandle * 0.96, L.handleH],
        [0, L.handleH]
    ];
    const handleBody = markNamedPart(makeMesh('oto_handle_body', makeLatheProfile(handleProfile, 24), matGrip));
    handleBody.position.set(0, handleStartY, 0);
    otoGroup.add(handleBody);

    const fluteGeo = makeRoundedBox(0.018 * S, L.handleH * 0.66, 0.018 * S, 0.006 * S, 2, 2.3);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        if (Math.abs(Math.sin(ang)) > 0.85) continue; // keep front badge & rear clip clean
        const flute = makeMesh(`oto_grip_flute_${i}`, fluteGeo, matRubber);
        flute.position.set(Math.cos(ang) * (L.rHandle * 0.96), handleStartY + L.handleH * 0.48, Math.sin(ang) * (L.rHandle * 0.96));
        flute.rotation.y = -ang;
        otoGroup.add(flute);
    }
    fluteGeo.dispose();

    const handleUpperCollar = makeMesh(
        'oto_handle_upper_collar',
        makeLatheProfile([
            [0, 0], [L.rHandle * 1.06, 0], [L.rHandle * 1.08, 0.038 * S],
            [L.rHandle * 0.98, 0.052 * S], [0, 0.052 * S]
        ], 24),
        matSteel
    );
    handleUpperCollar.position.set(0, handleStartY + L.handleH - 0.020 * S, 0);
    otoGroup.add(handleUpperCollar);

    // Front Status Bezel + Decal on upper handle
    const handleBadgeBezel = makeMesh(
        'oto_handle_badge_bezel',
        makeRoundedBox(0.068 * S, 0.135 * S, 0.026 * S, 0.008 * S, 2, 2.5),
        matSteel
    );
    handleBadgeBezel.position.set(0, handleStartY + L.handleH * 0.64, L.rHandle * 0.92);
    otoGroup.add(handleBadgeBezel);

    const matHandleDecal = makeCanvasDecal('mat_oto_handle_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w * 0.42, 24, w * 0.16, 62);
        ctx2d.fillRect(w * 0.24, 44, w * 0.52, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 118, w - 48, 16);
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('LED', 34, 184, w - 68);
        ctx2d.fillText('3.5V', 26, 222, w - 52);
    }, { width: 128, height: 256, roughness: 0.30, metalness: 0.08 });
    mountSurfaceDecal('oto_handle_badge_face', handleBadgeBezel, matHandleDecal, [0.052 * S, 0.112 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: otoGroup
    });

    // Rear Chrome Pocket Clip (-Z back_34 detail)
    const clipTopY = handleStartY + L.handleH - 0.005 * S;
    const clipMount = makeMesh(
        'oto_pocket_clip_mount',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, 2.4),
        matSteel
    );
    clipMount.position.set(0, clipTopY, -L.rHandle * 0.96);
    otoGroup.add(clipMount);

    const clipPts = [
        [0, clipTopY, -L.rHandle * 1.00],
        [0, clipTopY - 0.025 * S, -L.rHandle * 1.32],
        [0, clipTopY - 0.22 * S, -L.rHandle * 1.34],
        [0, clipTopY - 0.36 * S, -L.rHandle * 1.18]
    ];
    const clipArm = makeMesh(
        'oto_pocket_clip_arm',
        makeTaperedTube(clipPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 0, -1] }),
        matSteel
    );
    otoGroup.add(clipArm);

    const clipBall = makeMesh('oto_pocket_clip_tip', new THREE.SphereGeometry(0.015 * S, 10, 8), matSteel);
    clipBall.position.set(0, clipTopY - 0.36 * S, -L.rHandle * 1.14);
    otoGroup.add(clipBall);

    // 2C. Power Rheostat Dimmer Collar (Articulated Rotary Pivot)
    const rheostatY = handleStartY + L.handleH + 0.016 * S;
    const rheostatPivot = markNamedPart(mountPivotAtLocal('rheostat_pivot', otoGroup, [0, rheostatY, 0], {
        role: 'dial_control', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
    }));

    const rheoProfile = [
        [0, 0],
        [L.rRheostat * 0.95, 0],
        [L.rRheostat * 1.04, L.rheostatH * 0.25],
        [L.rRheostat * 1.04, L.rheostatH * 0.78],
        [L.rRheostat * 0.92, L.rheostatH],
        [0, L.rheostatH]
    ];
    rheostatPivot.add(makeMesh('oto_rheostat_ring', makeLatheProfile(rheoProfile, 24), matEnamel));

    const lugGeo = makeRoundedBox(0.018 * S, L.rheostatH * 0.62, 0.020 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const lug = makeMesh(`oto_rheostat_lug_${i}`, lugGeo, matGrip);
        lug.position.set(Math.cos(ang) * (L.rRheostat * 0.98), L.rheostatH * 0.52, Math.sin(ang) * (L.rRheostat * 0.98));
        lug.rotation.y = -ang;
        rheostatPivot.add(lug);
    }
    lugGeo.dispose();

    const powerLedBar = makeMesh(
        'oto_power_led_bar',
        makeRoundedBox(0.044 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matLed,
        false
    );
    powerLedBar.position.set(0, L.rheostatH * 0.52, L.rRheostat * 0.98);
    rheostatPivot.add(powerLedBar);

    // 2D. Bayonet Neck & Locking Lugs
    const neckY = rheostatY + L.rheostatH - 0.014 * S;
    const neckProfile = [
        [0, 0],
        [L.rNeck * 1.18, 0],
        [L.rNeck * 1.18, 0.022 * S],
        [L.rNeck * 0.96, 0.032 * S],
        [L.rNeck * 0.96, L.neckH - 0.014 * S],
        [L.rNeck * 1.12, L.neckH],
        [0, L.neckH]
    ];
    const bayonetNeck = markNamedPart(makeMesh('oto_bayonet_neck', makeLatheProfile(neckProfile, 20), matSteel));
    bayonetNeck.position.set(0, neckY, 0);
    otoGroup.add(bayonetNeck);

    const bayoLugGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const bayoLug = makeMesh(`oto_bayonet_lug_${sx > 0 ? 'l' : 'r'}`, bayoLugGeo, matBrass);
        bayoLug.position.set(sx * (L.rNeck * 1.06), neckY + L.neckH * 0.54, 0);
        otoGroup.add(bayoLug);
    }
    bayoLugGeo.dispose();

    // --- 3. Sculpted Otoscope Diagnostic Head ---
    const headCenterY = neckY + L.neckH + L.headH * 0.42;
    const headGroup = makeGroup('oto_diagnostic_head');
    headGroup.position.set(0, headCenterY, 0.012 * S);
    otoGroup.add(headGroup);

    const headMain = markNamedPart(makeMesh(
        'oto_head_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.042 * S, 3, roleProfile.smoothness), 0.10),
        matEnamel
    ));
    headGroup.add(headMain);

    for (const sx of [-1, 1]) {
        const cheek = makeMesh(
            `oto_head_cheek_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, L.headH * 0.56, L.headD * 0.62, 0.008 * S, 2, 2.5),
            matGrip
        );
        cheek.position.set(sx * (L.headW * 0.5 + 0.004 * S), 0.004 * S, -0.006 * S);
        headGroup.add(cheek);
    }

    const topCrest = makeMesh(
        'oto_head_top_ridge',
        makeRoundedBox(L.headW * 0.44, 0.024 * S, L.headD * 0.66, 0.010 * S, 2, 2.5),
        matSteel
    );
    topCrest.position.set(0, L.headH * 0.5 + 0.004 * S, 0.005 * S);
    headGroup.add(topCrest);

    const rearRecess = makeMesh(
        'oto_head_rear_recess',
        makeRecessedPanel(L.headW * 0.72, L.headH * 0.72, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S),
        matGrip
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, 0, -L.headD * 0.5 + 0.008 * S);
    headGroup.add(rearRecess);

    // 3A. Front Chrome Barrel & Speculum Cone (+Z)
    const barrelStartZ = L.headD * 0.5 - 0.022 * S;
    const barrelLen = 0.072 * S;
    const frontBarrel = makeMesh(
        'oto_front_barrel',
        makeLatheProfile([
            [0, 0], [L.rSpecBase * 1.18, 0], [L.rSpecBase * 1.18, barrelLen * 0.45],
            [L.rSpecBase * 1.08, barrelLen], [0, barrelLen]
        ], 24),
        matSteel
    );
    frontBarrel.rotation.x = Math.PI * 0.5;
    frontBarrel.position.set(0, 0.008 * S, barrelStartZ);
    headGroup.add(frontBarrel);

    const specStartZ = barrelStartZ + barrelLen - 0.016 * S;
    const lockCollar = makeMesh(
        'oto_speculum_lock_collar',
        makeLatheProfile([
            [0, 0], [L.rSpecBase * 1.24, 0], [L.rSpecBase * 1.26, 0.024 * S],
            [L.rSpecBase * 1.12, 0.040 * S], [0, 0.040 * S]
        ], 24),
        matBrass
    );
    lockCollar.rotation.x = Math.PI * 0.5;
    lockCollar.position.set(0, 0.008 * S, specStartZ - 0.004 * S);
    headGroup.add(lockCollar);

    const specProfile = [
        [0, 0],
        [L.rSpecBase * 1.06, 0],
        [L.rSpecBase * 1.02, 0.035 * S],
        [L.rSpecBase * 0.62, L.specLen * 0.45],
        [L.rSpecTip * 1.18, L.specLen - 0.016 * S],
        [L.rSpecTip, L.specLen],
        [L.rSpecTip * 0.68, L.specLen],
        [L.rSpecTip * 0.62, L.specLen - 0.022 * S],
        [0, L.specLen - 0.028 * S]
    ];
    const speculumCone = markNamedPart(makeMesh('oto_speculum_cone', makeLatheProfile(specProfile, 24), matRubber));
    speculumCone.rotation.x = Math.PI * 0.5;
    speculumCone.position.set(0, 0.008 * S, specStartZ + 0.016 * S);
    headGroup.add(speculumCone);

    const specTipZ = specStartZ + 0.016 * S + L.specLen;

    // Fiber-Optic Illumination Core (`core_pivot`) at Speculum Aperture
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, 0.008 * S, specTipZ - 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, bobAmpMeters: 0, bobHz: 0 }
    }));
    const fiberRingGeo = new THREE.TorusGeometry(L.rSpecTip * 0.78, Math.max(0.0045 * S, L.rSpecTip * 0.16), 8, 20);
    corePivot.add(makeMesh('oto_fiber_optic_ring', fiberRingGeo, matLed, false));
    fiberRingGeo.dispose();

    const condenserGeo = new THREE.SphereGeometry(L.rSpecTip * 0.62, 14, 10);
    condenserGeo.scale(1, 1, 0.45);
    corePivot.add(makeMesh('oto_condenser_lens', condenserGeo, matGlass, false));
    condenserGeo.dispose();

    // 3B. Rear Eyepiece & Swiveling 3x Magnifying Lens (`lens_pivot`)
    const eyepieceZ = -L.headD * 0.5 - 0.010 * S;
    const eyepieceCollar = makeMesh(
        'oto_eyepiece_collar',
        makeLatheProfile([
            [0, 0], [L.rLens * 1.06, 0], [L.rLens * 1.02, 0.032 * S],
            [L.rLens * 0.86, 0.038 * S], [0, 0.038 * S]
        ], 22),
        matSteel
    );
    eyepieceCollar.rotation.x = -Math.PI * 0.5;
    eyepieceCollar.position.set(0, 0.008 * S, eyepieceZ + 0.022 * S);
    headGroup.add(eyepieceCollar);

    const hingeX = L.rLens * 1.18;
    const hingeY = 0.008 * S;
    const hingeZ = eyepieceZ - 0.016 * S;
    const hingeBoss = makeMesh(
        'oto_lens_hinge_boss',
        makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 12),
        matBrass
    );
    hingeBoss.rotation.x = -Math.PI * 0.5;
    hingeBoss.position.set(hingeX, hingeY, hingeZ + 0.032 * S);
    headGroup.add(hingeBoss);

    const lensPivot = markNamedPart(mountPivotAtLocal('lens_pivot', headGroup, [hingeX, hingeY, hingeZ], {
        role: 'lens_swivel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 0] }
    }));
    const lensOffset = makeOffsetGroup(lensPivot, 'lens_offset', { rot: [0, 0, -0.10] });

    const lensArm = makeMesh(
        'oto_lens_hinge_arm',
        makeRoundedBox(hingeX * 0.65, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matSteel
    );
    lensArm.position.set(-hingeX * 0.30, 0, 0);
    lensOffset.add(lensArm);

    const bezelGeo = new THREE.TorusGeometry(L.rLens * 0.94, 0.011 * S, 10, 24);
    const lensBezel = markNamedPart(makeMesh('oto_magnifying_bezel', bezelGeo, matSteel));
    lensBezel.position.set(-hingeX, 0, 0);
    lensOffset.add(lensBezel);
    bezelGeo.dispose();

    const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.88, 18, 12);
    lensGlassGeo.scale(1, 1, 0.24);
    const lensGlass = markNamedPart(makeMesh('oto_magnifying_glass', lensGlassGeo, matGlass, false));
    lensGlass.position.set(-hingeX, 0, 0);
    lensOffset.add(lensGlass);
    lensGlassGeo.dispose();

    const lensTab = makeMesh(
        'oto_lens_thumb_tab',
        makeRoundedBox(0.026 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    lensTab.position.set(-hingeX - L.rLens * 1.02, 0, 0);
    lensOffset.add(lensTab);

    // --- 4. Optional Pneumatic Insufflation Port & Squeeze Bulb ---
    if (hasPneumaticPort) {
        const portX = -L.headW * 0.5 + 0.010 * S;
        const portY = -0.028 * S;
        const portZ = 0.018 * S;

        const nipple = markNamedPart(makeMesh(
            'oto_pneumatic_nipple',
            makeLatheProfile([
                [0, 0], [0.020 * S, 0], [0.020 * S, 0.026 * S],
                [0.014 * S, 0.032 * S], [0.016 * S, 0.054 * S],
                [0.011 * S, 0.068 * S], [0, 0.068 * S]
            ], 14),
            matBrass
        ));
        nipple.rotation.z = Math.PI * 0.5;
        nipple.position.set(portX, portY, portZ);
        headGroup.add(nipple);

        const tubeStartX = portX - 0.056 * S;
        const bulbCenterX = portX - 0.145 * S;
        const bulbTopY = portY - 0.24 * S;
        const tubePts = [
            [tubeStartX, portY, portZ],
            [tubeStartX - 0.055 * S, portY - 0.015 * S, portZ + 0.008 * S],
            [bulbCenterX - 0.012 * S, portY - 0.105 * S, portZ + 0.012 * S],
            [bulbCenterX, bulbTopY + 0.012 * S, portZ]
        ];
        const insufflationTube = markNamedPart(makeMesh(
            'oto_pneumatic_tube',
            makeTaperedTube(tubePts, [0.012 * S, 0.011 * S, 0.011 * S, 0.014 * S], 18, 10, { profile: 'round' }),
            matGrip
        ));
        headGroup.add(insufflationTube);

        const bulbH = 0.175 * S;
        const bulbProfile = [
            [0, 0],
            [0.018 * S, 0],
            [L.rBulb * 0.72, bulbH * 0.16],
            [L.rBulb * 1.02, bulbH * 0.44],
            [L.rBulb * 0.96, bulbH * 0.68],
            [L.rBulb * 0.52, bulbH * 0.88],
            [0.018 * S, bulbH],
            [0, bulbH]
        ];
        const squeezeBulb = markNamedPart(makeMesh('oto_pneumatic_bulb', makeLatheProfile(bulbProfile, 20), matRubber));
        squeezeBulb.position.set(bulbCenterX, bulbTopY - bulbH + 0.022 * S, portZ);
        headGroup.add(squeezeBulb);

        const valveCap = makeMesh(
            'oto_bulb_intake_valve',
            makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.016 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 14),
            matBrass
        );
        valveCap.position.set(bulbCenterX, bulbTopY - bulbH + 0.006 * S, portZ);
        headGroup.add(valveCap);
    }

    // --- 5. Standard Sockets & Colliders ---
    const labelTopY = L.handleBaseY + headCenterY + L.headH * 0.5 + 0.14 * S;
    addSocket('label_anchor', animGroup, [L.handleX, labelTopY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tip_fx', animGroup, [L.handleX, L.handleBaseY + headCenterY + 0.008 * S, 0.012 * S + specTipZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(otoGroup, { name: 'col_otoscope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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