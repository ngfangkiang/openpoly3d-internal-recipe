// Asset: diagnostic_otoscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Diagnostic ENT Otoscope with Fiber-Optic LED Core, Swivel Magnifier, Rheostat Dial,
// Interchangeable Speculum Cone, Optional Charging Cradle & Pneumatic Insufflator Bulb.

export const meta = {
    id: 'diagnostic_otoscope',
    name: 'Diagnostic ENT Otoscope',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'diagnostic_tool', 'illuminator'],
    sceneTags: ['medical', 'clinical', 'otoscope', 'ent', 'diagnostic', 'lab', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'surgical_obsidian', 'pediatric_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        speculumLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasPneumaticBulb: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Teal Docked',
            values: { colorway: 'clinical_teal', accentColor: '', speculumLength: 0.24, hasChargingDock: true, hasPneumaticBulb: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pediatric Handheld',
            values: { colorway: 'pediatric_cobalt', accentColor: '', speculumLength: 0.16, hasChargingDock: false, hasPneumaticBulb: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full ENT Pneumatic Station',
            values: { colorway: 'surgical_obsidian', accentColor: '', speculumLength: 0.34, hasChargingDock: true, hasPneumaticBulb: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Fiber-Optic Exam Active',
            values: { colorway: 'clinical_teal', accentColor: '#00E5FF', speculumLength: 0.25, hasChargingDock: true, hasPneumaticBulb: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Pneumatic Handheld Kit',
            values: { colorway: 'pediatric_cobalt', accentColor: '#FF9E2C', speculumLength: 0.28, hasChargingDock: false, hasPneumaticBulb: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['diagnostic_stethoscope', 'clinical_thermometer', 'digital_sphygmomanometer', 'medical_reflex_hammer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'surgical_obsidian', 'pediatric_cobalt'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const speculumLength = clamp(options.speculumLength, 0.16, 0.34, 0.24);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasPneumaticBulb = options.hasPneumaticBulb !== undefined ? Boolean(options.hasPneumaticBulb) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, speculumLength, hasChargingDock, hasPneumaticBulb, nightMode, scale: S });

    const PALETTES = {
        clinical_teal: { body: '#EDF3F6', grip: '#1F8A9C', metal: '#C4CFD9', speculum: '#2A313B', rubber: '#222831', glow: '#00E5FF' },
        surgical_obsidian: { body: '#3A424E', grip: '#1E232B', metal: '#CED6DE', speculum: '#1A1F26', rubber: '#252B34', glow: '#38BDF8' },
        pediatric_cobalt: { body: '#F4F7FA', grip: '#2F6FD6', metal: '#C8D2DC', speculum: '#283140', rubber: '#232A36', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockFootH = 0.022 * S;
    const dockH = 0.135 * S;
    const dockTopY = dockFootH + dockH;
    const handleBaseY = hasChargingDock ? (dockTopY - 0.015 * S) : 0;
    const handleH = 0.62 * S;
    const rHead = 0.112 * S;
    const headY = handleBaseY + handleH + rHead * 0.78;
    const headRearZ = -0.155 * S;
    const headFrontZ = 0.135 * S;
    const specStartZ = headFrontZ + 0.042 * S;
    const specLen = speculumLength * S;

    const L = strictLayout({
        S,
        dockW: 0.62 * S,
        dockH,
        dockD: 0.48 * S,
        dockFootH,
        dockTopY,
        handleBaseY,
        handleH,
        rHandle: 0.068 * S,
        rHead,
        headY,
        headRearZ,
        headFrontZ,
        specStartZ,
        specLen,
        specTipZ: specStartZ + specLen,
        rSpecBase: 0.072 * S,
        rSpecTip: 0.024 * S,
        rLens: 0.082 * S,
        rBulb: 0.064 * S
    });

    const matBody = makeMat('mat_oto_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matGrip = makeMat('mat_oto_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'knurled_grip', normalScale: 0.75
    });
    const matMetal = makeMat('mat_oto_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSpeculum = makeMat('mat_oto_speculum', 'secondary_trim', {
        color: pal.speculum, roughness: 0.48, metalness: 0.08
    });
    const matRubber = makeMat('mat_oto_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber', normalScale: 0.6
    });
    const matBrass = makeMat('mat_oto_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_oto_glass', 'glass_clear', {
        color: '#BCE8FA', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_oto_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oto_body) matByName.mat_oto_body.color.set(p.body);
        if (matByName.mat_oto_grip) matByName.mat_oto_grip.color.set(p.grip);
        if (matByName.mat_oto_metal) matByName.mat_oto_metal.color.set(p.metal);
        if (matByName.mat_oto_speculum) matByName.mat_oto_speculum.color.set(p.speculum);
        if (matByName.mat_oto_rubber) matByName.mat_oto_rubber.color.set(p.rubber);
        if (matByName.mat_oto_led) {
            matByName.mat_oto_led.color.set(g);
            setDayEmissive(matByName.mat_oto_led, g, 0.35);
            setNightEmissive(matByName.mat_oto_led, g, 1.65);
        }
    });

    const latheSeg = lodSeg(24, 14);
    const sm = roleProfile.smoothness;

    // 1. Optional Desktop Charging Cradle & Spare Specula Rack
    let dockBase = null;
    if (hasChargingDock) {
        dockBase = markNamedPart(makeMesh('oto_charging_dock', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.038 * S, 3, sm), matBody));
        dockBase.position.set(0, L.dockFootH + L.dockH * 0.5, 0);
        animGroup.add(dockBase);

        const trimPlate = makeMesh('oto_dock_top_trim', makeRoundedBox(L.dockW * 0.88, 0.014 * S, L.dockD * 0.86, 0.012 * S, 2, sm), matRubber);
        trimPlate.position.set(0, L.dockTopY + 0.004 * S, 0);
        animGroup.add(trimPlate);

        const footGeo = makeRoundedBox(0.095 * S, L.dockFootH + 0.008 * S, 0.095 * S, 0.010 * S, 2, sm);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`oto_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.dockW * 0.38), (L.dockFootH + 0.008 * S) * 0.5, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const wellCollar = markNamedPart(makeMesh('oto_dock_well_collar', makeLatheProfile([
            [0, -0.025 * S],
            [L.rHandle + 0.036 * S, -0.025 * S],
            [L.rHandle + 0.034 * S, 0.048 * S],
            [L.rHandle + 0.024 * S, 0.068 * S],
            [L.rHandle + 0.006 * S, 0.068 * S],
            [L.rHandle + 0.004 * S, 0.002 * S],
            [0, 0.002 * S]
        ], latheSeg), matMetal));
        wellCollar.position.set(0, L.dockTopY, 0);
        animGroup.add(wellCollar);

        const dockLedRing = makeMesh('oto_dock_charge_ring', new THREE.TorusGeometry(L.rHandle + 0.031 * S, 0.0055 * S, 8, latheSeg), matGlow, false);
        dockLedRing.rotation.x = Math.PI * 0.5;
        dockLedRing.position.set(0, L.dockTopY + 0.056 * S, 0);
        animGroup.add(dockLedRing);

        const plaqueHousing = markNamedPart(makeMesh('oto_dock_console_bezel', makeRoundedBox(0.28 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, sm), matRubber));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);

        const matDockScreen = makeCanvasDecal('mat_oto_dock_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F1F8';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('ENT-PRO 3.5V', 28, 62, w - 180);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('FIBER OPTIC LED', 28, 114, w - 180);
            for (let i = 0; i < 4; i++) {
                ctx2d.fillStyle = i < 3 ? glowHex : '#283444';
                ctx2d.fillRect(w - 132 + i * 26, 46, 18, 68);
            }
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('oto_dock_console_screen', plaqueHousing, matDockScreen, [0.235 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPortBay = makeMesh('oto_dock_rear_port', makeRecessedPanel(0.18 * S, 0.062 * S, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S), matRubber);
        rearPortBay.rotation.y = Math.PI;
        rearPortBay.position.set(0, L.dockFootH + L.dockH * 0.5, -L.dockD * 0.5 + 0.010 * S);
        animGroup.add(rearPortBay);

        const usbCollar = makeMesh('oto_dock_usbc_port', makeRoundedBox(0.056 * S, 0.022 * S, 0.020 * S, 0.006 * S, 2, sm), matMetal);
        usbCollar.position.set(0, L.dockFootH + L.dockH * 0.5, -L.dockD * 0.5 + 0.002 * S);
        animGroup.add(usbCollar);

        // Asymmetric Spare Specula Caddy on -X side of dock (clear of +X pneumatic bulb)
        const spareOffsets = [
            { x: -L.dockW * 0.31, z: 0.08 * S, rB: 0.044 * S, rT: 0.016 * S, h: 0.13 * S, tag: 'sm' },
            { x: -L.dockW * 0.31, z: -0.09 * S, rB: 0.050 * S, rT: 0.020 * S, h: 0.16 * S, tag: 'lg' }
        ];
        for (const sp of spareOffsets) {
            const peg = makeMesh(`oto_spare_peg_${sp.tag}`, makeLatheProfile([
                [0, -0.015 * S], [sp.rB + 0.008 * S, -0.015 * S], [sp.rB + 0.006 * S, 0.016 * S], [0, 0.016 * S]
            ], 16), matMetal);
            peg.position.set(sp.x, L.dockTopY + 0.008 * S, sp.z);
            const cone = makeMesh(`oto_spare_speculum_${sp.tag}`, makeLatheProfile([
                [0, 0], [sp.rB, 0], [sp.rB * 0.88, sp.h * 0.18], [sp.rT, sp.h],
                [sp.rT - 0.005 * S, sp.h], [sp.rB * 0.62, sp.h * 0.22], [0, sp.h * 0.22]
            ], 18), matSpeculum);
            cone.position.set(sp.x, L.dockTopY + 0.018 * S, sp.z);
            animGroup.add(peg, cone);
        }
    }

    // 2. Ergonomic Battery Handle (Primary Vertical Axis +Y)
    const capMesh = markNamedPart(makeMesh('oto_battery_cap', makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.86, 0],
        [L.rHandle * 0.98, 0.014 * S],
        [L.rHandle * 0.98, 0.058 * S],
        [L.rHandle * 0.90, 0.070 * S],
        [0, 0.070 * S]
    ], latheSeg), matMetal));
    capMesh.position.set(0, L.handleBaseY, 0);
    animGroup.add(capMesh);

    const contactRing = makeMesh('oto_charge_contact', makeLatheProfile([
        [0, -0.003 * S], [L.rHandle * 0.56, -0.003 * S], [L.rHandle * 0.56, 0.008 * S], [0, 0.008 * S]
    ], 16), matBrass);
    contactRing.position.set(0, L.handleBaseY + 0.004 * S, 0);
    animGroup.add(contactRing);

    const handleCore = markNamedPart(makeMesh('oto_handle_barrel', makeLatheProfile([
        [0, 0.055 * S],
        [L.rHandle * 0.94, 0.055 * S],
        [L.rHandle * 0.98, 0.10 * S],
        [L.rHandle * 0.92, 0.28 * S],
        [L.rHandle * 1.02, 0.46 * S],
        [L.rHandle * 0.96, 0.51 * S],
        [0, 0.51 * S]
    ], latheSeg), matBody));
    handleCore.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleCore);

    const gripSleeve = markNamedPart(makeMesh('oto_handle_grip_sleeve', makeLatheProfile([
        [0, 0.095 * S],
        [L.rHandle * 1.03, 0.095 * S],
        [L.rHandle * 1.05, 0.14 * S],
        [L.rHandle * 0.98, 0.28 * S],
        [L.rHandle * 1.07, 0.45 * S],
        [L.rHandle * 1.02, 0.48 * S],
        [0, 0.48 * S]
    ], latheSeg), matGrip));
    gripSleeve.position.set(0, L.handleBaseY, 0);
    animGroup.add(gripSleeve);

    const ribGeo = makeRoundedBox(0.016 * S, 0.33 * S, 0.018 * S, 0.005 * S, 2, sm);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`oto_grip_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(Math.sin(ang) * (L.rHandle * 0.99), L.handleBaseY + 0.285 * S, Math.cos(ang) * (L.rHandle * 0.99));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Pocket Clip on -Z Rear of Handle (Back 3/4 Signature Detail)
    const clipBand = makeMesh('oto_clip_collar', makeLatheProfile([
        [0, 0.478 * S], [L.rHandle * 1.09, 0.478 * S], [L.rHandle * 1.09, 0.504 * S], [0, 0.504 * S]
    ], latheSeg), matMetal);
    clipBand.position.set(0, L.handleBaseY, 0);
    const clipArm = markNamedPart(makeMesh('oto_pocket_clip', makeTaperedTube([
        [0, L.handleBaseY + 0.492 * S, -L.rHandle * 0.92],
        [0, L.handleBaseY + 0.485 * S, -L.rHandle * 1.38],
        [0, L.handleBaseY + 0.34 * S, -L.rHandle * 1.36],
        [0, L.handleBaseY + 0.21 * S, -L.rHandle * 1.24]
    ], [0.014 * S, 0.014 * S, 0.011 * S, 0.010 * S], 14, 8, { profile: 'strap', widthHint: [1, 0, 0], aspect: 0.42 }), matMetal));
    const clipTip = makeMesh('oto_pocket_clip_tip', new THREE.SphereGeometry(0.014 * S, 10, 8), matMetal);
    clipTip.position.set(0, L.handleBaseY + 0.205 * S, -L.rHandle * 1.20);
    animGroup.add(clipBand, clipArm, clipTip);

    // 3. Articulated Rheostat Dimmer Collar (rheostat_pivot)
    const rheostatPivot = markNamedPart(mountPivotAtLocal('rheostat_pivot', animGroup, [0, L.handleBaseY + 0.535 * S, 0], {
        role: 'rotary_dial', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-150, 150] }
    }));
    const rheostatRing = makeMesh('oto_rheostat_ring', makeLatheProfile([
        [0, -0.032 * S],
        [L.rHandle * 1.12, -0.032 * S],
        [L.rHandle * 1.16, -0.018 * S],
        [L.rHandle * 1.16, 0.018 * S],
        [L.rHandle * 1.10, 0.032 * S],
        [0, 0.032 * S]
    ], latheSeg), matMetal);
    const rheostatTab = makeMesh('oto_rheostat_thumb_tab', makeRoundedBox(0.028 * S, 0.044 * S, 0.034 * S, 0.007 * S, 2, sm), matGrip);
    rheostatTab.position.set(0, 0, L.rHandle * 1.15);
    const rheostatPip = makeMesh('oto_power_indicator_pip', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
    rheostatPip.position.set(0, 0.010 * S, L.rHandle * 1.32);
    rheostatPivot.add(rheostatRing, rheostatTab, rheostatPip);

    // Bayonet Neck Bridge into Otoscope Head
    const neckMesh = markNamedPart(makeMesh('oto_bayonet_neck', makeLatheProfile([
        [0, 0.555 * S],
        [L.rHandle * 0.82, 0.555 * S],
        [L.rHandle * 0.72, 0.595 * S],
        [L.rHandle * 0.78, 0.650 * S],
        [L.rHandle * 0.92, 0.690 * S],
        [0, 0.690 * S]
    ], latheSeg), matMetal));
    neckMesh.position.set(0, L.handleBaseY, 0);
    animGroup.add(neckMesh);

    const lugGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, sm);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`oto_bayonet_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
        lug.position.set(sx * (L.rHandle * 0.76), L.handleBaseY + 0.598 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Sculpted Diagnostic Otoscope Head (+Z Forward)
    const headHousing = markNamedPart(makeMesh('oto_head_housing', makeLatheProfile([
        [0, L.headRearZ],
        [L.rHead * 0.86, L.headRearZ],
        [L.rHead * 0.98, L.headRearZ + 0.030 * S],
        [L.rHead * 1.02, -0.02 * S],
        [L.rHead * 0.94, 0.08 * S],
        [L.rHead * 0.78, L.headFrontZ],
        [0, L.headFrontZ]
    ], latheSeg), matBody));
    headHousing.rotation.x = Math.PI * 0.5;
    headHousing.position.set(0, L.headY, 0);
    animGroup.add(headHousing);

    const headCrest = makeMesh('oto_head_dorsal_crest', makeRoundedBox(L.rHead * 0.82, 0.044 * S, 0.21 * S, 0.016 * S, 2, sm), matGrip);
    headCrest.position.set(0, L.headY + L.rHead * 0.84, -0.015 * S);
    animGroup.add(headCrest);

    // Side Calibration Dial Boss on -X Face (3X Magnification Emblem)
    const dialBoss = makeMesh('oto_side_dial_boss', makeLatheProfile([
        [0, -0.012 * S], [0.056 * S, -0.012 * S], [0.054 * S, 0.014 * S], [0.048 * S, 0.018 * S], [0, 0.018 * S]
    ], 20), matMetal);
    dialBoss.rotation.z = Math.PI * 0.5;
    dialBoss.position.set(-L.rHead * 0.95, L.headY, -0.015 * S);
    animGroup.add(dialBoss);

    const matDialDecal = makeCanvasDecal('mat_oto_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141B24';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('3X', cx, cy + 4, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.0, nightUseAccent: true });
    mountSurfaceDecal('oto_side_dial_face', dialBoss, matDialDecal, [0.084 * S, 0.084 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Rear Eyepiece & Swiveling Magnifying Lens Assembly (lens_pivot)
    const eyepieceBezel = markNamedPart(makeMesh('oto_rear_eyepiece_bezel', makeLatheProfile([
        [0, -0.028 * S],
        [L.rLens * 1.10, -0.028 * S],
        [L.rLens * 1.12, 0.012 * S],
        [L.rLens * 0.90, 0.012 * S],
        [L.rLens * 0.86, -0.014 * S],
        [0, -0.014 * S]
    ], latheSeg), matRubber));
    eyepieceBezel.rotation.x = Math.PI * 0.5;
    eyepieceBezel.position.set(0, L.headY, L.headRearZ - 0.006 * S);
    animGroup.add(eyepieceBezel);

    const hingeKnuckle = makeMesh('oto_lens_hinge_knuckle', makeRoundedBox(0.032 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, sm), matMetal);
    hingeKnuckle.position.set(L.rLens * 1.05, L.headY, L.headRearZ - 0.018 * S);
    animGroup.add(hingeKnuckle);

    const lensPivot = markNamedPart(mountPivotAtLocal('lens_pivot', animGroup, [L.rLens * 1.08, L.headY, L.headRearZ - 0.026 * S], {
        role: 'hinge_lens', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-95, 0] }
    }));
    const lensFrame = makeMesh('oto_magnifier_frame', new THREE.TorusGeometry(L.rLens * 0.92, 0.012 * S, 10, latheSeg), matMetal);
    lensFrame.position.set(-L.rLens * 1.08, 0, -0.008 * S);
    const lensArm = makeMesh('oto_magnifier_hinge_arm', makeRoundedBox(0.036 * S, 0.024 * S, 0.020 * S, 0.005 * S, 2, sm), matMetal);
    lensArm.position.set(-0.014 * S, 0, -0.006 * S);
    const lensGlass = makeMesh('oto_magnifier_glass', makeLatheProfile([
        [0, -0.009 * S], [L.rLens * 0.86, -0.004 * S], [L.rLens * 0.86, 0.004 * S], [0, 0.009 * S]
    ], latheSeg), matGlass, false);
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(-L.rLens * 1.08, 0, -0.008 * S);
    const lensTab = makeMesh('oto_magnifier_tab', makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, sm), matGrip);
    lensTab.position.set(-L.rLens * 2.02, 0, -0.008 * S);
    lensPivot.add(lensFrame, lensArm, lensGlass, lensTab);

    // 6. Front Bayonet Collar, Hollow Tapered Speculum Cone & Fiber-Optic LED Core
    const frontCollar = markNamedPart(makeMesh('oto_speculum_collar', makeLatheProfile([
        [0, -0.015 * S],
        [L.rSpecBase * 1.18, -0.015 * S],
        [L.rSpecBase * 1.20, 0.028 * S],
        [L.rSpecBase * 1.06, 0.052 * S],
        [0, 0.052 * S]
    ], latheSeg), matMetal));
    frontCollar.rotation.x = Math.PI * 0.5;
    frontCollar.position.set(0, L.headY, L.headFrontZ);
    animGroup.add(frontCollar);

    const speculumCone = markNamedPart(makeMesh('oto_speculum_cone', makeLatheProfile([
        [0, 0],
        [L.rSpecBase, 0],
        [L.rSpecBase * 0.94, 0.028 * S],
        [L.rSpecBase * 0.72, L.specLen * 0.34],
        [L.rSpecTip, L.specLen],
        [L.rSpecTip - 0.006 * S, L.specLen],
        [L.rSpecBase * 0.58, L.specLen * 0.30],
        [L.rSpecBase * 0.62, 0.022 * S],
        [0, 0.022 * S]
    ], latheSeg), matSpeculum));
    speculumCone.rotation.x = Math.PI * 0.5;
    speculumCone.position.set(0, L.headY, L.specStartZ);
    animGroup.add(speculumCone);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, L.specStartZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fiberRing = makeMesh('oto_fiber_optic_ring', new THREE.TorusGeometry(L.rSpecBase * 0.44, 0.0075 * S, 8, 20), matGlow, false);
    const ledCoreLens = makeMesh('oto_led_emitter_bulb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 1))), matGlow, false);
    ledCoreLens.position.set(0, 0, 0.012 * S);
    corePivot.add(fiberRing, ledCoreLens);

    // 7. Insufflator Pneumatic Port (+X Side) & Optional Squeeze Bulb
    const portNipple = markNamedPart(makeMesh('oto_pneumatic_port', makeLatheProfile([
        [0, -0.015 * S], [0.022 * S, -0.015 * S], [0.022 * S, 0.018 * S],
        [0.015 * S, 0.026 * S], [0.017 * S, 0.044 * S], [0.012 * S, 0.048 * S], [0, 0.048 * S]
    ], 16), matMetal));
    portNipple.rotation.z = -Math.PI * 0.5;
    portNipple.position.set(L.rHead * 0.88, L.headY - 0.014 * S, 0.032 * S);
    animGroup.add(portNipple);

    if (hasPneumaticBulb) {
        const bulbTopY = L.handleBaseY + L.handleH * 0.54;
        const tubePts = [
            [L.rHead * 0.92 + 0.036 * S, L.headY - 0.014 * S, 0.032 * S],
            [L.rHead + 0.145 * S, L.headY - 0.035 * S, 0.020 * S],
            [L.rHead + 0.175 * S, L.headY - 0.17 * S, -0.010 * S],
            [L.rHead + 0.165 * S, bulbTopY + 0.018 * S, -0.022 * S]
        ];
        const airTube = markNamedPart(makeMesh('oto_pneumatic_tube', makeTaperedTube(tubePts, 0.013 * S, 18, 10), matRubber));
        const bulbCollar = makeMesh('oto_pneumatic_collar', makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.026 * S], [0, 0.026 * S]
        ], 16), matMetal);
        bulbCollar.position.set(L.rHead + 0.165 * S, bulbTopY, -0.022 * S);

        const bulbMesh = markNamedPart(makeMesh('oto_pneumatic_bulb', makeLatheProfile([
            [0, -0.205 * S],
            [0.020 * S, -0.205 * S],
            [L.rBulb * 0.88, -0.165 * S],
            [L.rBulb * 1.04, -0.105 * S],
            [L.rBulb * 0.82, -0.040 * S],
            [0.022 * S, 0.008 * S],
            [0, 0.008 * S]
        ], latheSeg), matRubber));
        bulbMesh.position.set(L.rHead + 0.165 * S, bulbTopY, -0.022 * S);

        const bulbValve = makeMesh('oto_pneumatic_valve', makeLatheProfile([
            [0, -0.018 * S], [0.018 * S, -0.018 * S], [0.020 * S, 0.010 * S], [0, 0.010 * S]
        ], 14), matBrass);
        bulbValve.position.set(L.rHead + 0.165 * S, bulbTopY - 0.205 * S, -0.022 * S);
        animGroup.add(airTube, bulbCollar, bulbMesh, bulbValve);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.headY + L.rHead + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleBaseY + L.handleH * 0.45, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, L.headY, L.specTipZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_otoscope_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (dockBase) {
        addAutoCollider(dockBase, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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