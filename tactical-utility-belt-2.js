// Asset: tactical_utility_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Modular stylized waist utility belt with articulated buckle clasp, hinged pouches, and sliding lumbar canister.

export const meta = {
    id: 'tactical_utility_belt',
    name: 'Tactical Utility Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'openable_pouches', 'sliding_canister', 'tool_holster'],
    sceneTags: ['utility_belt', 'wearable', 'tactical', 'adventure', 'pouches'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'tactical_obsidian', 'cyber_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasTechModules: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Belt', values: { colorway: 'ranger_leather', fitClearance: 1.0, pouchCount: 4, hasTechModules: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Scout', values: { colorway: 'ranger_leather', fitClearance: 0.9, pouchCount: 2, hasTechModules: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Ops Loadout', values: { colorway: 'tactical_obsidian', fitClearance: 1.2, pouchCount: 6, hasTechModules: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Recon Open', values: { colorway: 'cyber_cobalt', fitClearance: 1.05, pouchCount: 6, hasTechModules: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Leather Rig', values: { colorway: 'tactical_obsidian', fitClearance: 1.1, pouchCount: 4, hasTechModules: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_field_backpack', 'scout_visor_goggles', 'grappling_hook_launcher', 'ranger_canvas_canteen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'tactical_obsidian', 'cyber_cobalt'], 'ranger_leather');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const pouchCount = clampInt(options.pouchCount, 2, 6, 4);
    const hasTechModules = options.hasTechModules !== undefined ? Boolean(options.hasTechModules) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, hasTechModules, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: {
            leather: '#6B442A', trim: '#9C6B3F', liner: '#3A322C',
            hardware: '#D4A24C', darkMetal: '#3A414A', glass: '#8FD3F4', led: '#FF9E2C'
        },
        tactical_obsidian: {
            leather: '#353B44', trim: '#545D6A', liner: '#262A30',
            hardware: '#B8C4D0', darkMetal: '#2B3038', glass: '#7FC8E8', led: '#38E89A'
        },
        cyber_cobalt: {
            leather: '#2B4C7E', trim: '#4A73B0', liner: '#222A3A',
            hardware: '#C6D4E4', darkMetal: '#323A48', glass: '#8FD3F4', led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: 1
    });

    const baseHalfW = clr.torsoHalfW || 0.168;
    const baseDepth = clr.torsoDepth || 0.132;
    const L = strictLayout({
        S,
        pouchCount,
        hasTechModules,
        beltRx: baseHalfW * 1.08 * fitClearance * S,
        beltRz: baseDepth * 1.08 * fitClearance * S,
        beltH: 0.072 * S,
        beltThick: 0.020 * S,
        linerH: 0.084 * S,
        linerThick: 0.012 * S,
        buckleW: 0.106 * S,
        buckleH: 0.088 * S,
        buckleD: 0.030 * S,
        pouchW: 0.092 * S,
        pouchH: 0.116 * S,
        pouchD: 0.056 * S,
        sideW: 0.078 * S,
        sideH: 0.112 * S,
        sideD: 0.048 * S,
        rCanister: 0.032 * S,
        canisterLen: 0.148 * S,
        rRivet: 0.0075 * S,
        rStud: 0.009 * S,
        rVial: 0.014 * S
    });

    const matLeather = makeMat('mat_belt_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pouch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matLiner = makeMat('mat_belt_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_hardware_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const buckleDecalMat = makeCanvasDecal('decal_buckle_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.hardware;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.72, h * 0.54);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.28, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D', w * 0.5, h * 0.54, w * 0.40);
    }, { size: 256, roughness: 0.38, metalness: 0.35, transparent: true });

    const screenDecalMat = makeCanvasDecal('decal_radio_screen', (ctx, w, h) => {
        ctx.fillStyle = '#111A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.led;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.led;
        for (let i = 0; i < 5; i++) {
            const barH = 26 + i * 16;
            ctx.fillRect(28 + i * 28, h - 32 - barH, 18, barH);
        }
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('CH-07', 26, 26, w - 52);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('98% OK', 26, 74, w - 52);
    }, {
        size: 256, roughness: 0.18, metalness: 0.08, transparent: false,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_belt_leather) matByName.mat_belt_leather.color.set(p.leather);
        if (matByName.mat_pouch_trim) matByName.mat_pouch_trim.color.set(p.trim);
        if (matByName.mat_belt_liner) matByName.mat_belt_liner.color.set(p.liner);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.darkMetal);
        if (matByName.mat_canister_glass) matByName.mat_canister_glass.color.set(p.glass);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(p.led);
            setDayEmissive(matByName.mat_status_led, p.led, 0.25);
            setNightEmissive(matByName.mat_status_led, p.led, 1.45);
        }
    });

    const evalBeltFrame = (angRad, radialOut = 0) => {
        const s = Math.sin(angRad);
        const c = Math.cos(angRad);
        const rx = L.beltRx + L.beltThick * 0.5 + radialOut;
        const rz = L.beltRz + L.beltThick * 0.5 + radialOut;
        const yaw = Math.atan2(L.beltRz * s, L.beltRx * c);
        return { pos: [rx * s, 0, rz * c], yaw };
    };

    const makeBeltLoopGeo = (rx, rz, halfH, halfT) => {
        const segRing = lodSeg(32, 18);
        const path = [];
        for (let i = 0; i < segRing; i++) {
            const a = (i / segRing) * Math.PI * 2;
            path.push([rx * Math.sin(a), 0, rz * Math.cos(a)]);
        }
        const bevel = Math.min(halfH, halfT) * 0.34;
        const profile = [
            [halfH - bevel, -halfT],
            [halfH, -halfT + bevel],
            [halfH, halfT - bevel],
            [halfH - bevel, halfT],
            [-halfH + bevel, halfT],
            [-halfH, halfT - bevel],
            [-halfH, -halfT + bevel],
            [-halfH + bevel, -halfT]
        ];
        return makeLoftSurface(path, [
            { t: 0, profile, scale: 1 },
            { t: 1, profile, scale: 1 }
        ], { closed: true, tubularSeg: segRing, radialSeg: profile.length, normalHint: [0, 1, 0] });
    };

    const beltBand = markNamedPart(makeMesh('belt_main_band', makeBeltLoopGeo(L.beltRx, L.beltRz, L.beltH * 0.5, L.beltThick * 0.5), matLeather));
    const beltLiner = markNamedPart(makeMesh('belt_inner_liner', makeBeltLoopGeo(L.beltRx - 0.008 * S, L.beltRz - 0.008 * S, L.linerH * 0.5, L.linerThick * 0.5), matLiner));
    animGroup.add(beltBand, beltLiner);

    const lumbarMount = makeGroup('lumbar_pad_mount');
    lumbarMount.position.set(0, 0.006 * S, -(L.beltRz + L.beltThick * 0.25));
    lumbarMount.rotation.y = Math.PI;
    const lumbarPad = markNamedPart(makeMesh('belt_lumbar_pad', makeRoundedBox(0.19 * S, 0.112 * S, 0.032 * S, 0.012 * S, 2, 2.4), matLiner));
    lumbarMount.add(lumbarPad);
    for (const [idx, sx] of [-0.056 * S, 0.056 * S].entries()) {
        const rib = makeMesh(`belt_lumbar_rib_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.026 * S, 0.098 * S, 0.018 * S, 0.006 * S, 2, 2.3), matTrim);
        rib.position.set(sx, 0, 0.012 * S);
        lumbarMount.add(rib);
    }
    animGroup.add(lumbarMount);

    const keeperAngles = [-0.42, 0.42, -2.35, 2.35];
    for (const [idx, ang] of keeperAngles.entries()) {
        const f = evalBeltFrame(ang, -0.004 * S);
        const keeper = makeMesh(`belt_keeper_${idx + 1}`, makeRoundedBox(0.024 * S, L.beltH + 0.016 * S, L.beltThick + 0.014 * S, 0.006 * S, 2, 2.3), matTrim);
        keeper.position.set(f.pos[0], 0, f.pos[2]);
        keeper.rotation.y = f.yaw;
        animGroup.add(keeper);
    }

    const rivetAngles = [-0.24, 0.24, -1.26, 1.26, -2.72, 2.72];
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [idx, ang] of rivetAngles.entries()) {
        const f = evalBeltFrame(ang, 0.002 * S);
        const rivet = makeMesh(`belt_rivet_${idx + 1}`, rivetGeo, matHardware);
        rivet.position.set(f.pos[0], 0, f.pos[2]);
        rivet.rotation.y = f.yaw;
        animGroup.add(rivet);
    }

    const buckleMountZ = L.beltRz + L.beltThick * 0.42;
    const buckleHousing = markNamedPart(makeMesh('buckle_housing', makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }), matDarkMetal));
    buckleHousing.position.set(0, 0, buckleMountZ + L.buckleD * 0.35);
    animGroup.add(buckleHousing);

    const bucklePinBar = makeMesh('buckle_pin_bar', makeRoundedBox(L.buckleW * 0.86, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.2), matHardware);
    bucklePinBar.position.set(0, L.buckleH * 0.34, buckleMountZ + L.buckleD * 0.72);
    animGroup.add(bucklePinBar);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tab = makeMesh(`buckle_release_tab_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.024 * S, 0.005 * S, 2, 2.3), matHardware);
        tab.position.set(sgn * (L.buckleW * 0.5 + 0.006 * S), 0, buckleMountZ + L.buckleD * 0.35);
        animGroup.add(tab);
    }

    const buckleClaspPivot = markNamedPart(mountPivotAtLocal('buckle_clasp_pivot', animGroup, [0, L.buckleH * 0.34, buckleMountZ + L.buckleD * 0.72], {
        role: 'buckle_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const buckleClaspOffset = makeOffsetGroup(buckleClaspPivot, 'buckle_clasp_offset', { rot: [-openAmount * 0.88, 0, 0] });
    const buckleClaspPlate = markNamedPart(makeMesh('buckle_clasp_plate', makeRoundedBox(L.buckleW * 0.76, L.buckleH * 0.72, 0.016 * S, 0.006 * S, 2, 2.4), matHardware));
    buckleClaspPlate.position.set(0, -L.buckleH * 0.34, 0.008 * S);
    buckleClaspOffset.add(buckleClaspPlate);
    mountSurfaceDecal('buckle_emblem_decal', buckleClaspPlate, buckleDecalMat, [L.buckleW * 0.62, L.buckleH * 0.58], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: buckleClaspOffset
    });

    if (hasTechModules) {
        const ledBar = makeMesh('buckle_status_led', makeRoundedBox(0.036 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matLed, false);
        ledBar.position.set(0, -L.buckleH * 0.60, 0.014 * S);
        buckleClaspOffset.add(ledBar);
    }

    const buildFrontPouch = (sideTag, angRad) => {
        const f = evalBeltFrame(angRad, -0.006 * S);
        const mount = makeGroup(`pouch_mount_${sideTag}`);
        mount.position.set(f.pos[0], -0.010 * S, f.pos[2]);
        mount.rotation.y = f.yaw;
        animGroup.add(mount);

        const beltLoop = makeMesh(`pouch_loop_${sideTag}`, makeRoundedBox(L.pouchW * 0.58, L.beltH + 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.3), matTrim);
        beltLoop.position.set(0, 0.010 * S, 0.004 * S);
        mount.add(beltLoop);

        const body = markNamedPart(makeMesh(`pouch_body_${sideTag}`, makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, 2, 2.4), matLeather));
        body.position.set(0, 0, L.pouchD * 0.5 + 0.004 * S);
        mount.add(body);

        const innerLip = makeMesh(`pouch_recess_lip_${sideTag}`, makeRecessedPanel(L.pouchW * 0.84, 0.016 * S, L.pouchD * 0.78, 0.009 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' }), matLiner);
        innerLip.position.set(0, L.pouchH * 0.5 - 0.003 * S, L.pouchD * 0.5 + 0.004 * S);
        mount.add(innerLip);

        const toolCap = makeMesh(`pouch_inner_cap_${sideTag}`, makeRoundedBox(L.pouchW * 0.44, 0.018 * S, L.pouchD * 0.36, 0.005 * S, 2, 2.2), matHardware);
        toolCap.position.set(sideTag === 'l' ? -0.010 * S : 0.010 * S, L.pouchH * 0.5 + 0.004 * S, L.pouchD * 0.5 + 0.004 * S);
        mount.add(toolCap);

        const flapPivot = markNamedPart(mountPivotAtLocal(`pouch_flap_${sideTag}_pivot`, mount, [0, L.pouchH * 0.48, 0.008 * S], {
            role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const flapOffset = makeOffsetGroup(flapPivot, `pouch_flap_${sideTag}_offset`, { rot: [-openAmount * 1.48, 0, 0] });

        const flapTop = makeMesh(`pouch_flap_top_${sideTag}`, makeRoundedBox(L.pouchW + 0.008 * S, 0.018 * S, L.pouchD + 0.010 * S, 0.006 * S, 2, 2.4), matTrim);
        flapTop.position.set(0, 0.008 * S, L.pouchD * 0.5);
        const flapFront = makeMesh(`pouch_flap_front_${sideTag}`, makeRoundedBox(L.pouchW + 0.006 * S, L.pouchH * 0.46, 0.016 * S, 0.006 * S, 2, 2.4), matTrim);
        flapFront.position.set(0, -L.pouchH * 0.20, L.pouchD + 0.006 * S);
        const studGeo = new THREE.CylinderGeometry(L.rStud, L.rStud, 0.010 * S, 8);
        studGeo.rotateX(Math.PI * 0.5);
        const flapStud = makeMesh(`pouch_flap_stud_${sideTag}`, studGeo, matHardware);
        flapStud.position.set(0, -L.pouchH * 0.32, L.pouchD + 0.014 * S);
        flapOffset.add(flapTop, flapFront, flapStud);
    };

    buildFrontPouch('l', 0.82);
    buildFrontPouch('r', -0.82);

    if (pouchCount >= 4) {
        const fL = evalBeltFrame(1.66, -0.004 * S);
        const sideLeftMount = makeGroup('side_module_l_mount');
        sideLeftMount.position.set(fL.pos[0], -0.006 * S, fL.pos[2]);
        sideLeftMount.rotation.y = fL.yaw;
        animGroup.add(sideLeftMount);

        if (hasTechModules) {
            const radioBody = markNamedPart(makeMesh('radio_transceiver_body', makeRoundedBox(L.sideW, L.sideH, L.sideD, 0.012 * S, 2, 2.4), matDarkMetal));
            radioBody.position.set(0, 0, L.sideD * 0.5);
            const radioCradle = makeMesh('radio_leather_cradle', makeRoundedBox(L.sideW + 0.010 * S, L.sideH * 0.48, L.sideD + 0.008 * S, 0.008 * S, 2, 2.3), matLeather);
            radioCradle.position.set(0, -L.sideH * 0.24, L.sideD * 0.48);
            const antenna = makeMesh('radio_whip_antenna', makeTaperedTube([[0, 0, 0], [0, 0.088 * S, -0.008 * S]], [0.0065 * S, 0.0032 * S], 8, 6), matDarkMetal);
            antenna.position.set(-L.sideW * 0.28, L.sideH * 0.46, L.sideD * 0.45);
            const rKnob = 0.011 * S;
            const dialKnob = makeMesh('radio_dial_knob', new THREE.CylinderGeometry(rKnob, rKnob, 0.018 * S, 8), matHardware);
            dialKnob.position.set(L.sideW * 0.22, L.sideH * 0.54, L.sideD * 0.48);
            sideLeftMount.add(radioBody, radioCradle, antenna, dialKnob);
            mountSurfaceDecal('radio_screen_decal', radioBody, screenDecalMat, [L.sideW * 0.72, L.sideH * 0.34], {
                face: '+z', shape: 'rect', offsetUV: [0, 0.018 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: sideLeftMount
            });
        } else {
            const sidePouchL = markNamedPart(makeMesh('side_pouch_l', makeRoundedBox(L.sideW, L.sideH * 0.92, L.sideD, 0.012 * S, 2, 2.4), matLeather));
            sidePouchL.position.set(0, 0, L.sideD * 0.5);
            const sideStrapL = makeMesh('side_pouch_strap_l', makeRoundedBox(0.022 * S, L.sideH * 0.98, L.sideD + 0.010 * S, 0.005 * S, 2, 2.3), matTrim);
            sideStrapL.position.set(0, 0, L.sideD * 0.5);
            sideLeftMount.add(sidePouchL, sideStrapL);
        }

        const fR = evalBeltFrame(-1.66, -0.004 * S);
        const sideRightMount = makeGroup('side_module_r_mount');
        sideRightMount.position.set(fR.pos[0], -0.012 * S, fR.pos[2]);
        sideRightMount.rotation.y = fR.yaw;
        animGroup.add(sideRightMount);

        const holsterSleeve = markNamedPart(makeMesh('hip_holster_sleeve_r', makeRoundedBox(L.sideW * 0.92, L.sideH * 0.84, L.sideD * 0.88, 0.012 * S, 2, 2.4), matLeather));
        holsterSleeve.position.set(0, 0, L.sideD * 0.44);
        holsterSleeve.rotation.z = -0.14;
        const holsterRim = makeMesh('hip_holster_rim_r', makeRoundedBox(L.sideW * 0.98, 0.018 * S, L.sideD * 0.94, 0.005 * S, 2, 2.3), matHardware);
        holsterRim.position.set(-0.005 * S, L.sideH * 0.36, L.sideD * 0.44);
        holsterRim.rotation.z = -0.14;

        const rCan = 0.022 * S;
        const flaskGeo = makeLatheProfile([
            [0, -0.056 * S], [rCan * 0.88, -0.056 * S], [rCan, -0.044 * S],
            [rCan, 0.032 * S], [rCan * 0.62, 0.044 * S], [rCan * 0.68, 0.058 * S], [0, 0.058 * S]
        ], lodSeg(14, 10));
        const sideCanister = makeMesh('hip_utility_flask_r', flaskGeo, matDarkMetal);
        sideCanister.position.set(0.002 * S, 0.016 * S, L.sideD * 0.44);
        sideCanister.rotation.z = -0.14;

        const carabiner = makeMesh('hip_carabiner_r', makeTaperedTube([
            [0, 0.018 * S, 0], [0.016 * S, 0.008 * S, 0], [0.014 * S, -0.020 * S, 0],
            [-0.014 * S, -0.020 * S, 0], [-0.016 * S, 0.008 * S, 0]
        ], 0.0045 * S, 12, 6, { closed: true }), matHardware);
        carabiner.position.set(L.sideW * 0.48, -0.028 * S, L.sideD * 0.56);
        sideRightMount.add(holsterSleeve, holsterRim, sideCanister, carabiner);
    }

    if (pouchCount >= 6) {
        const vialGeo = makeLatheProfile([
            [0, -0.042 * S], [L.rVial, -0.042 * S], [L.rVial, 0.034 * S],
            [L.rVial * 0.72, 0.044 * S], [0, 0.044 * S]
        ], lodSeg(12, 8));
        for (const [idx, ang] of [2.32, -2.32].entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const f = evalBeltFrame(ang, -0.004 * S);
            const rackMount = makeGroup(`rear_vial_rack_${sideTag}`);
            rackMount.position.set(f.pos[0], -0.006 * S, f.pos[2]);
            rackMount.rotation.y = f.yaw;
            animGroup.add(rackMount);

            const rackBack = makeMesh(`vial_rack_back_${sideTag}`, makeRoundedBox(0.068 * S, 0.088 * S, 0.022 * S, 0.007 * S, 2, 2.3), matTrim);
            rackBack.position.set(0, 0, 0.010 * S);
            const rackBand = makeMesh(`vial_rack_band_${sideTag}`, makeRoundedBox(0.074 * S, 0.022 * S, 0.044 * S, 0.005 * S, 2, 2.3), matHardware);
            rackBand.position.set(0, -0.008 * S, 0.022 * S);
            rackMount.add(rackBack, rackBand);

            for (const [vIdx, vx] of [-0.017 * S, 0.017 * S].entries()) {
                const vial = makeMesh(`utility_vial_${sideTag}_${vIdx + 1}`, vialGeo, hasTechModules ? matGlass : matDarkMetal);
                vial.position.set(vx, 0.006 * S, 0.026 * S);
                rackMount.add(vial);
                if (hasTechModules) {
                    const core = makeMesh(`utility_vial_core_${sideTag}_${vIdx + 1}`, new THREE.CylinderGeometry(L.rVial * 0.58, L.rVial * 0.58, 0.046 * S, 8), matLed, false);
                    core.position.set(vx, 0.0, 0.026 * S);
                    rackMount.add(core);
                }
            }
        }
    }

    const rearCanisterZ = -(L.beltRz + L.beltThick * 0.5 + L.rCanister + 0.014 * S);
    for (const [idx, sx] of [-0.046 * S, 0.046 * S].entries()) {
        const band = makeMesh(`canister_cinch_band_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.020 * S, L.rCanister * 2.28, L.rCanister * 2.15, 0.006 * S, 2, 2.3), matTrim);
        band.position.set(sx, -0.004 * S, rearCanisterZ + 0.008 * S);
        animGroup.add(band);
    }

    const rearCanisterPivot = markNamedPart(mountPivotAtLocal('rear_canister_pivot', animGroup, [0, -0.004 * S, rearCanisterZ], {
        role: 'canister_slide', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [0, 0.08 * S] }, slideAxis: [1, 0, 0], defaultOpenRatio: openAmount
    }));
    const rearCanisterOffset = makeOffsetGroup(rearCanisterPivot, 'rear_canister_offset', { rot: [0, 0, 0], pos: [openAmount * 0.068 * S, 0, 0] });

    const canisterGeo = makeLatheProfile([
        [0, -L.canisterLen * 0.5], [L.rCanister * 0.88, -L.canisterLen * 0.5],
        [L.rCanister, -L.canisterLen * 0.42], [L.rCanister, L.canisterLen * 0.42],
        [L.rCanister * 0.88, L.canisterLen * 0.5], [0, L.canisterLen * 0.5]
    ], lodSeg(16, 10));
    canisterGeo.rotateZ(-Math.PI * 0.5);
    const canisterBody = markNamedPart(makeMesh('rear_canister_body', canisterGeo, matDarkMetal));
    rearCanisterOffset.add(canisterBody);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const cap = makeMesh(`rear_canister_cap_${idx === 0 ? 'r' : 'l'}`, makeRoundedBox(0.018 * S, L.rCanister * 1.92, L.rCanister * 1.92, 0.006 * S, 2, 2.3), matHardware);
        cap.position.set(sgn * (L.canisterLen * 0.48), 0, 0);
        rearCanisterOffset.add(cap);
    }
    const pullRing = makeMesh('rear_canister_pull_ring', makeTaperedTube([
        [0, 0.014 * S, 0], [0.018 * S, 0.010 * S, 0], [0.018 * S, -0.010 * S, 0], [0, -0.014 * S, 0]
    ], 0.004 * S, 8, 6), matHardware);
    pullRing.position.set(L.canisterLen * 0.54, 0, 0);
    rearCanisterOffset.add(pullRing);

    for (const [idx, ang] of [0.46, -0.46].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const f = evalBeltFrame(ang, 0.004 * S);
        const dRing = makeMesh(`belt_d_ring_${sideTag}`, makeTaperedTube([
            [-0.014 * S, 0.006 * S, 0], [0.014 * S, 0.006 * S, 0],
            [0.012 * S, -0.016 * S, 0], [-0.012 * S, -0.016 * S, 0]
        ], 0.004 * S, 10, 6, { closed: true }), matHardware);
        dRing.position.set(f.pos[0], -L.beltH * 0.54, f.pos[2]);
        dRing.rotation.y = f.yaw;
        animGroup.add(dRing);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    const fHolsterR = evalBeltFrame(-1.66, L.sideD + 0.010 * S);
    addSocket('hip_holster_r', animGroup, [fHolsterR.pos[0], -0.010 * S, fHolsterR.pos[2]], [0, fHolsterR.yaw, 0], { accepts: ['tool', 'weapon_ranged', 'prop_small'] });
    const fPouchL = evalBeltFrame(0.82, L.pouchD + 0.010 * S);
    addSocket('belt_pouch_l', animGroup, [fPouchL.pos[0], -0.010 * S, fPouchL.pos[2]], [0, fPouchL.yaw, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', rearCanisterOffset, [0, 0, -L.rCanister - 0.008 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small', 'tool'] });

    addCollider({
        name: 'col_belt_front', type: 'box', parentNode: animGroup,
        center: [0, -0.005 * S, L.beltRz + L.pouchD * 0.55],
        halfExtents: [L.beltRx * 0.85, L.pouchH * 0.54, L.pouchD * 0.65], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_rear', type: 'box', parentNode: animGroup,
        center: [0, 0, -(L.beltRz + L.rCanister * 1.1)],
        halfExtents: [L.beltRx * 0.82, L.beltH * 0.85, L.rCanister * 1.4], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_side_l', type: 'box', parentNode: animGroup,
        center: [L.beltRx + L.sideD * 0.5, -0.006 * S, 0],
        halfExtents: [L.sideD * 0.72, L.sideH * 0.55, L.beltRz * 0.82], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_side_r', type: 'box', parentNode: animGroup,
        center: [-(L.beltRx + L.sideD * 0.5), -0.006 * S, 0],
        halfExtents: [L.sideD * 0.72, L.sideH * 0.55, L.beltRz * 0.82], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}