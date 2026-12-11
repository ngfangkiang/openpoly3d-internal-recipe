// Asset: eight_bay_raid_storage | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'eight_bay_raid_storage',
    name: 'Eight-Bay RAID Storage',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_array', 'hotswap_tray', 'status_display', 'surface_placement'],
    sceneTags: ['raid', 'nas', 'storage', 'server', 'office_tech', 'workstation', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_graphite', options: ['space_graphite', 'silver_pro', 'obsidian_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisDepth: { type: 'number', group: 'proportion', default: 0.44, min: 0.38, max: 0.52, step: 0.02 },
        hasTopHandleRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Space Graphite 8-Bay', values: { colorway: 'space_graphite', accentColor: '', chassisDepth: 0.44, hasTopHandleRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver NAS', values: { colorway: 'silver_pro', accentColor: '', chassisDepth: 0.38, hasTopHandleRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deep Enterprise Array', values: { colorway: 'obsidian_red', accentColor: '', chassisDepth: 0.52, hasTopHandleRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Rack Telemetry', values: { colorway: 'space_graphite', accentColor: '#00E5FF', chassisDepth: 0.46, hasTopHandleRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Silver Studio', values: { colorway: 'silver_pro', accentColor: '#FF9E2C', chassisDepth: 0.42, hasTopHandleRack: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['creator_workstation_desk', 'dual_monitor_arm_rig', 'compact_ups_battery', 'studio_audio_interface'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_graphite', 'silver_pro', 'obsidian_red'], 'space_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisDepth = clamp(options.chassisDepth, 0.38, 0.52, 0.44);
    const hasTopHandleRack = options.hasTopHandleRack !== undefined ? Boolean(options.hasTopHandleRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisDepth, hasTopHandleRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        space_graphite: { chassis: '#3C434F', trim: '#232830', metal: '#B8C4D0', caddy: '#2C323C', rubber: '#1C2026', glow: '#00E5FF', ledOk: '#22E58A' },
        silver_pro: { chassis: '#C6CED8', trim: '#39414D', metal: '#DCE4EE', caddy: '#46505E', rubber: '#22262E', glow: '#2F6FD6', ledOk: '#28E08C' },
        obsidian_red: { chassis: '#282C34', trim: '#191C22', metal: '#9AA6B4', caddy: '#323742', rubber: '#16181D', glow: '#FF3B6B', ledOk: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyWVal = 0.58 * S;
    const bodyHVal = 0.34 * S;
    const bodyDVal = chassisDepth * S;
    const footHVal = 0.024 * S;
    const bodyBotYVal = footHVal - 0.004 * S;
    const bodyCenterYVal = bodyBotYVal + bodyHVal * 0.5;
    const bodyTopYVal = bodyBotYVal + bodyHVal;
    const frontBezelDVal = 0.052 * S;
    const bayAreaWVal = 0.436 * S;
    const bayHVal = 0.276 * S;
    const ctrlWVal = 0.096 * S;

    const L = strictLayout({
        S,
        bodyW: bodyWVal,
        bodyH: bodyHVal,
        bodyD: bodyDVal,
        footH: footHVal,
        rFoot: 0.026 * S,
        bodyBotY: bodyBotYVal,
        bodyCenterY: bodyCenterYVal,
        bodyTopY: bodyTopYVal,
        frontBezelD: frontBezelDVal,
        mainShellD: bodyDVal - frontBezelDVal,
        bayCount: 8,
        bayAreaW: bayAreaWVal,
        bayH: bayHVal,
        bayPitch: bayAreaWVal / 8,
        bayFaceW: (bayAreaWVal / 8) - 0.006 * S,
        bayAreaCenterX: 0.052 * S,
        ctrlW: ctrlWVal,
        ctrlCenterX: -bodyWVal * 0.5 + ctrlWVal * 0.5 + 0.018 * S,
        trayD: Math.min(0.24 * S, bodyDVal * 0.56),
        trayStroke: 0.165 * S,
        oledW: 0.070 * S,
        oledH: 0.068 * S,
        rFan: 0.072 * S,
        rBtn: 0.015 * S,
        rLed: 0.0042 * S,
        handleH: 0.044 * S,
        topSocketY: bodyTopYVal + (hasTopHandleRack ? 0.046 * S : 0.008 * S),
        rearIoX: -0.145 * S,
        rearIoY: bodyCenterYVal - 0.062 * S,
        rearIoW: 0.21 * S,
        rearIoH: 0.11 * S,
        specPlateX: 0.145 * S,
        specPlateY: bodyBotYVal + 0.046 * S,
        specPlateW: 0.16 * S,
        specPlateH: 0.056 * S,
        smoothness: roleProfile.smoothness || 2.55
    });

    const matChassis = makeMat('mat_raid_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_raid_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.14, microKind: 'panel_lines'
    });
    const matCaddy = makeMat('mat_raid_caddy', 'secondary_trim', {
        color: pal.caddy, roughness: 0.54, metalness: 0.24, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_raid_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_raid_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_raid_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matLedOk = makeMat('mat_raid_led_ok', 'emissive_core', {
        color: pal.ledOk, roughness: 0.14, metalness: 0.05,
        emissive: pal.ledOk, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: pal.ledOk, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.ledOk, nightEmissiveIntensity: 1.55
    });
    const matLedAccent = makeMat('mat_raid_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_raid_oled_decal', (ctx, w, h) => {
        ctx.fillStyle = '#09111B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 48px monospace';
        ctx.fillText('RAID-6 PRO', 36, 86, w - 72);
        ctx.fillStyle = '#22E58A';
        ctx.font = 'bold 38px monospace';
        ctx.fillText('HEALTHY 8/8', 36, 152, w - 72);
        ctx.fillStyle = '#DCE8F5';
        ctx.font = '32px monospace';
        ctx.fillText('VOL: 128 TB', 36, 224, w - 72);
        ctx.fillText('NET: 10GbE x2', 36, 274, w - 72);
        ctx.fillText('TEMP: 36 C', 36, 324, w - 72);
        for (let b = 0; b < 8; b++) {
            const bx = 36 + b * 55;
            ctx.fillStyle = (b === 0 || b === 4) && openAmount > 0.15 ? '#FF9E2C' : '#22E58A';
            ctx.fillRect(bx, 386, 40, 74);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matRearDecal = makeCanvasDecal('mat_raid_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A8696';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('OP3D-NAS8000 · 8-BAY', 28, 66, w - 56);
        ctx.fillStyle = '#9AA8B8';
        ctx.font = '26px monospace';
        ctx.fillText('100-240V AC · 50/60Hz · 350W', 28, 122, w - 56);
        ctx.fillText('10GbE LAN1/2 · USB4 · eSATA', 28, 168, w - 56);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CAUTION: HOT-SWAP ARRAY', 28, 218, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.46, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raid_chassis) matByName.mat_raid_chassis.color.set(p.chassis);
        if (matByName.mat_raid_trim) matByName.mat_raid_trim.color.set(p.trim);
        if (matByName.mat_raid_caddy) matByName.mat_raid_caddy.color.set(p.caddy);
        if (matByName.mat_raid_metal) matByName.mat_raid_metal.color.set(p.metal);
        if (matByName.mat_raid_rubber) matByName.mat_raid_rubber.color.set(p.rubber);
        if (matByName.mat_raid_led_ok) {
            matByName.mat_raid_led_ok.color.set(p.ledOk);
            setDayEmissive(matByName.mat_raid_led_ok, p.ledOk, 0.45);
            setNightEmissive(matByName.mat_raid_led_ok, p.ledOk, 1.55);
        }
        if (matByName.mat_raid_led_accent) {
            matByName.mat_raid_led_accent.color.set(g);
            setDayEmissive(matByName.mat_raid_led_accent, g, 0.38);
            setNightEmissive(matByName.mat_raid_led_accent, g, 1.65);
        }
        if (matByName.mat_raid_oled_decal) {
            setDayEmissive(matByName.mat_raid_oled_decal, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_raid_oled_decal, '#FFFFFF', 1.15);
        }
    });

    // 1. Vibration-Damping Rubber Feet + Machined Collars (y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.005 * S], [L.rFoot * 0.96, L.footH], [0, L.footH]
    ], lodSeg(14, 10));
    const footCollarGeo = makeLatheProfile([
        [0, L.footH * 0.42], [L.rFoot * 1.05, L.footH * 0.42], [L.rFoot * 1.05, L.footH * 0.88], [0, L.footH * 0.88]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.bodyW * 0.5 - 0.056 * S);
            const fz = sz * (L.bodyD * 0.5 - 0.062 * S);
            const foot = markNamedPart(makeMesh(`raid_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`raid_foot_collar_${tag}`, footCollarGeo, matMetal);
            collar.position.set(fx, 0, fz);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    // 2. Primary Chassis Shell + Front Recessed 8-Bay Drive Cage + Side Intake Vents
    const mainShell = markNamedPart(makeMesh(
        'raid_chassis_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.mainShellD, 0.018 * S, 2, L.smoothness)),
        matChassis
    ));
    mainShell.position.set(0, L.bodyCenterY, -L.frontBezelD * 0.5);
    animGroup.add(mainShell);

    const bayCageD = L.frontBezelD + 0.012 * S;
    const bayCage = markNamedPart(makeMesh(
        'raid_bay_cage',
        makeRecessedPanel(L.bayAreaW + 0.022 * S, L.bayH + 0.022 * S, bayCageD, 0.011 * S, bayCageD * 0.82, 0.004 * S, { upAxis: '+z' }),
        matTrim
    ));
    bayCage.position.set(L.bayAreaCenterX, L.bodyCenterY, L.bodyD * 0.5 - bayCageD * 0.5);
    animGroup.add(bayCage);

    // Subtle front chamfered outer bezel frame around entire front perimeter
    const topLip = makeMesh('raid_front_lip_top', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, 0.018 * S, L.frontBezelD + 0.006 * S, 0.006 * S, 1, 2.6)), matChassis);
    topLip.position.set(0, L.bodyTopY - 0.011 * S, L.bodyD * 0.5 - (L.frontBezelD + 0.006 * S) * 0.5);
    const botLip = makeMesh('raid_front_lip_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, 0.018 * S, L.frontBezelD + 0.006 * S, 0.006 * S, 1, 2.6)), matChassis);
    botLip.position.set(0, L.bodyBotY + 0.011 * S, L.bodyD * 0.5 - (L.frontBezelD + 0.006 * S) * 0.5);
    animGroup.add(topLip, botLip);

    // Side recessed intake vents (+X and -X)
    const sideVentL = L.mainShellD * 0.64;
    const sideVentH = L.bodyH * 0.56;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ventPanel = makeMesh(
            `raid_side_vent_${tag}`,
            makeRecessedPanel(0.014 * S, sideVentH, sideVentL, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        ventPanel.position.set(sgn * (L.bodyW * 0.5 - 0.001 * S), L.bodyCenterY, -L.frontBezelD * 0.5);
        animGroup.add(ventPanel);
        for (let i = 0; i < 5; i++) {
            const ly = L.bodyCenterY - sideVentH * 0.34 + i * (sideVentH * 0.17);
            const fin = makeMesh(`raid_side_fin_${tag}_${i}`, makeRoundedBox(0.006 * S, 0.006 * S, sideVentL - 0.032 * S, 0.002 * S, 1, 2.6), matMetal);
            fin.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), ly, -L.frontBezelD * 0.5);
            animGroup.add(fin);
        }
    }

    // 3. Eight Hot-Swap Drive Bays (Bays 1 & 5 articulated prismatic_slide + hinged release latch)
    const frontFaceZ = L.bodyD * 0.5;
    let tray1Off = null;
    const ledGeo = new THREE.BoxGeometry(0.014 * S, 0.005 * S, 0.005 * S);
    const lockGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.005 * S, 8);
    lockGeo.rotateX(Math.PI * 0.5);

    const buildTrayFrontAssembly = (parent, idx, isArticulated, latchAngle) => {
        const facePlate = makeMesh(
            `raid_bay_face_${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayFaceW, L.bayH - 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.55)),
            matCaddy
        );
        facePlate.position.set(0, 0, -0.004 * S);
        parent.add(facePlate);

        // Perforated cooling slots on drive caddy face
        for (let r = 0; r < 4; r++) {
            const ry = -0.068 * S + r * 0.026 * S;
            const slotBar = makeMesh(`raid_bay_vent_${idx}_${r}`, makeRoundedBox(L.bayFaceW * 0.72, 0.009 * S, 0.005 * S, 0.002 * S, 1, 2.6), matTrim);
            slotBar.position.set(0, ry, 0.004 * S);
            parent.add(slotBar);
        }

        // Top drive activity LED + lock cylinder
        const led = makeMesh(`raid_bay_led_${idx}`, ledGeo, (isArticulated && openAmount > 0.15) ? matLedAccent : matLedOk, false);
        led.position.set(-L.bayFaceW * 0.18, L.bayH * 0.40, 0.005 * S);
        const lock = makeMesh(`raid_bay_lock_${idx}`, lockGeo, matMetal);
        lock.position.set(L.bayFaceW * 0.22, L.bayH * 0.40, 0.005 * S);
        parent.add(led, lock);

        // Brushed aluminum hot-swap release lever
        if (isArticulated) {
            const leverPivot = markNamedPart(mountPivotAtLocal(`lever_bay_${idx}_pivot`, parent, [0, L.bayH * 0.30, 0.005 * S], {
                role: 'tray_latch', kind: 'rigid_pivot', axes: ['x'],
                limitsDeg: { x: [0, 48] }, defaultOpenRatio: openAmount
            }));
            const leverOff = makeOffsetGroup(leverPivot, `lever_bay_${idx}_offset`, { rot: [latchAngle, 0, 0] });
            const leverArm = makeMesh(`raid_bay_lever_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayFaceW * 0.78, 0.062 * S, 0.009 * S, 0.003 * S, 1, 2.5)), matMetal);
            leverArm.position.set(0, -0.026 * S, 0.005 * S);
            leverOff.add(leverArm);
        } else {
            const leverStatic = makeMesh(`raid_bay_lever_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayFaceW * 0.78, 0.062 * S, 0.009 * S, 0.003 * S, 1, 2.5)), matMetal);
            leverStatic.position.set(0, L.bayH * 0.30 - 0.026 * S, 0.009 * S);
            parent.add(leverStatic);
        }

        // Bottom thumb-tab grip
        const gripTab = makeMesh(`raid_bay_grip_${idx}`, makeRoundedBox(L.bayFaceW * 0.64, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.6), matMetal);
        gripTab.position.set(0, -L.bayH * 0.40, 0.006 * S);
        parent.add(gripTab);
    };

    for (let i = 0; i < L.bayCount; i++) {
        const bayNum = i + 1;
        const bx = L.bayAreaCenterX + L.bayAreaW * 0.5 - L.bayPitch * (i + 0.5);
        if (bayNum === 1 || bayNum === 5) {
            const ratio = bayNum === 1 ? openAmount : openAmount * 0.45;
            const trayPivot = markNamedPart(mountPivotAtLocal(`drawer_bay_${bayNum}_pivot`, animGroup, [bx, L.bodyCenterY, frontFaceZ], {
                role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: ratio
            }));
            const trayOff = makeOffsetGroup(trayPivot, `drawer_bay_${bayNum}_offset`, { pos: [0, 0, ratio * L.trayStroke] });
            if (bayNum === 1) tray1Off = trayOff;

            // Full 3.5" enterprise HDD carrier + drive body inside sliding tray
            const hddBody = markNamedPart(makeMesh(
                `raid_hdd_body_${bayNum}`,
                makeRoundedBox(L.bayFaceW * 0.84, L.bayH * 0.80, L.trayD, 0.005 * S, 1, 2.55),
                matTrim
            ));
            hddBody.position.set(0, -0.004 * S, -L.trayD * 0.5 - 0.006 * S);
            const hddPlate = makeMesh(
                `raid_hdd_plate_${bayNum}`,
                makeRoundedBox(L.bayFaceW * 0.88, L.bayH * 0.62, L.trayD * 0.78, 0.003 * S, 1, 2.6),
                matMetal
            );
            hddPlate.position.set(0, 0.006 * S, -L.trayD * 0.5 - 0.006 * S);
            trayOff.add(hddBody, hddPlate);

            buildTrayFrontAssembly(trayOff, bayNum, true, ratio * 0.72);
        } else {
            const bayGroup = new THREE.Group();
            bayGroup.name = `raid_bay_static_${bayNum}`;
            bayGroup.position.set(bx, L.bodyCenterY, frontFaceZ);
            animGroup.add(bayGroup);
            buildTrayFrontAssembly(bayGroup, bayNum, false, 0);
        }
    }
    ledGeo.dispose();
    lockGeo.dispose();

    // 4. Right-Side Control & Telemetry Column (-X front)
    const ctrlHousing = markNamedPart(makeMesh(
        'raid_ctrl_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.bayH + 0.020 * S, bayCageD, 0.010 * S, 2, 2.55)),
        matChassis
    ));
    ctrlHousing.position.set(L.ctrlCenterX, L.bodyCenterY, frontFaceZ - bayCageD * 0.5);
    animGroup.add(ctrlHousing);

    const oledY = L.bodyCenterY + 0.078 * S;
    const oledBezel = markNamedPart(makeMesh(
        'raid_oled_bezel',
        makeRecessedPanel(L.oledW + 0.014 * S, L.oledH + 0.014 * S, 0.016 * S, 0.006 * S, 0.011 * S, 0.003 * S, { upAxis: '+z' }),
        matTrim
    ));
    oledBezel.position.set(L.ctrlCenterX, oledY, frontFaceZ + 0.002 * S);
    animGroup.add(oledBezel);

    const oledBack = makeMesh('raid_oled_back', makeRoundedBox(L.oledW, L.oledH, 0.006 * S, 0.002 * S, 1, 2.6), matTrim);
    oledBack.position.set(L.ctrlCenterX, oledY, frontFaceZ + 0.004 * S);
    animGroup.add(oledBack);

    mountSurfaceDecal('raid_oled_screen', oledBack, matOledDecal, [L.oledW * 0.94, L.oledH * 0.92], {
        face: '+z', surfaceOffset: 0.0045
    });

    const oledGlass = makeMesh('raid_oled_glass', makeRoundedBox(L.oledW + 0.006 * S, L.oledH + 0.006 * S, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    oledGlass.position.set(L.ctrlCenterX, oledY, frontFaceZ + 0.015 * S);
    animGroup.add(oledGlass);

    // Status LED strip (4 stacked indicator LEDs)
    const sysLedGeo = new THREE.BoxGeometry(0.016 * S, 0.005 * S, 0.005 * S);
    for (let k = 0; k < 4; k++) {
        const sy = L.bodyCenterY + 0.012 * S - k * 0.014 * S;
        const sysLed = makeMesh(`raid_sys_led_${k}`, sysLedGeo, k === 0 ? matLedAccent : matLedOk, false);
        sysLed.position.set(L.ctrlCenterX - 0.018 * S, sy, frontFaceZ + 0.003 * S);
        const sysBar = makeMesh(`raid_sys_label_${k}`, makeRoundedBox(0.026 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.6), matMetal);
        sysBar.position.set(L.ctrlCenterX + 0.012 * S, sy, frontFaceZ + 0.002 * S);
        animGroup.add(sysLed, sysBar);
    }
    sysLedGeo.dispose();

    // Illuminated Power Button + Front USB-C / Quick-Copy Port
    const pwrY = L.bodyCenterY - 0.068 * S;
    const pwrRingGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 1.25, 0], [L.rBtn * 1.25, 0.007 * S], [0, 0.007 * S]
    ], lodSeg(14, 10));
    pwrRingGeo.rotateX(Math.PI * 0.5);
    const pwrRing = makeMesh('raid_power_ring', pwrRingGeo, matLedAccent, false);
    pwrRing.position.set(L.ctrlCenterX, pwrY, frontFaceZ + 0.001 * S);
    const pwrBtnGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 0.92, 0], [L.rBtn * 0.86, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(14, 10));
    pwrBtnGeo.rotateX(Math.PI * 0.5);
    const pwrBtn = markNamedPart(makeMesh('raid_power_button', pwrBtnGeo, matMetal));
    pwrBtn.position.set(L.ctrlCenterX, pwrY, frontFaceZ + 0.002 * S);
    animGroup.add(pwrRing, pwrBtn);
    pwrRingGeo.dispose();
    pwrBtnGeo.dispose();

    const frontUsb = makeMesh('raid_front_usb_port', makeRecessedPanel(0.032 * S, 0.016 * S, 0.010 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' }), matMetal);
    frontUsb.position.set(L.ctrlCenterX, L.bodyCenterY - 0.108 * S, frontFaceZ + 0.002 * S);
    animGroup.add(frontUsb);

    // 5. Rear Panel (-Z): Dual Articulated 120mm Cooling Fans + Rear I/O + Spec Plate
    const backFaceZ = -L.bodyD * 0.5;
    const fanShroudGeo = makeLatheProfile([
        [L.rFan * 0.86, 0], [L.rFan * 1.08, 0], [L.rFan * 1.08, 0.014 * S], [L.rFan * 0.86, 0.014 * S]
    ], lodSeg(18, 12));
    fanShroudGeo.rotateX(-Math.PI * 0.5);

    const fanHubGeo = makeLatheProfile([
        [0, 0], [L.rFan * 0.28, 0], [L.rFan * 0.28, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(12, 8));
    fanHubGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * 0.145 * S;
        const fy = L.bodyCenterY + 0.062 * S;
        const shroud = markNamedPart(makeMesh(`raid_fan_shroud_${tag}`, fanShroudGeo, matTrim));
        shroud.position.set(fx, fy, backFaceZ + 0.004 * S);
        animGroup.add(shroud);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${tag}_pivot`, animGroup, [fx, fy, backFaceZ - 0.003 * S], {
            role: 'cooling_fan', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const hub = makeMesh(`raid_fan_hub_${tag}`, fanHubGeo, matCaddy);
        fanPivot.add(hub);
        for (let b = 0; b < 7; b++) {
            const ang = (b / 7) * Math.PI * 2;
            const blade = makeMesh(`raid_fan_blade_${tag}_${b}`, makeRoundedBox(L.rFan * 0.56, 0.018 * S, 0.005 * S, 0.002 * S, 1, 2.5), matCaddy);
            blade.position.set(Math.cos(ang) * L.rFan * 0.52, Math.sin(ang) * L.rFan * 0.52, -0.004 * S);
            blade.rotation.set(0.32, 0, ang);
            fanPivot.add(blade);
        }

        // Protective wire grille bars across fan opening
        for (let g = 0; g < 2; g++) {
            const gBar = makeMesh(`raid_fan_guard_${tag}_${g}`, makeRoundedBox(L.rFan * 2.02, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.6), matMetal);
            gBar.position.set(fx, fy, backFaceZ - 0.013 * S);
            gBar.rotation.z = g * Math.PI * 0.5;
            animGroup.add(gBar);
        }
    }
    fanShroudGeo.dispose();
    fanHubGeo.dispose();

    // Rear I/O Module (10GbE LAN x2, USB4/Thunderbolt, AC C14 Power Inlet)
    const rearIoPlate = markNamedPart(makeMesh('raid_rear_io_plate', makeRoundedBox(L.rearIoW, L.rearIoH, 0.010 * S, 0.004 * S, 1, 2.6), matTrim));
    rearIoPlate.position.set(L.rearIoX, L.rearIoY, backFaceZ - 0.002 * S);
    animGroup.add(rearIoPlate);

    // Dual 10GbE Ethernet Ports + Link LEDs
    for (let p = 0; p < 2; p++) {
        const px = L.rearIoX - 0.068 * S + p * 0.036 * S;
        const rj45 = makeMesh(`raid_lan_port_${p + 1}`, makeRecessedPanel(0.024 * S, 0.022 * S, 0.010 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' }), matMetal);
        rj45.position.set(px, L.rearIoY + 0.016 * S, backFaceZ - 0.006 * S);
        const linkLed = makeMesh(`raid_lan_led_${p + 1}`, new THREE.BoxGeometry(0.006 * S, 0.005 * S, 0.004 * S), matLedOk, false);
        linkLed.position.set(px + 0.008 * S, L.rearIoY + 0.031 * S, backFaceZ - 0.008 * S);
        animGroup.add(rj45, linkLed);
    }

    // AC Power Inlet + Rocker Switch
    const psuInlet = makeMesh('raid_psu_inlet', makeRecessedPanel(0.046 * S, 0.034 * S, 0.012 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' }), matRubber);
    psuInlet.position.set(L.rearIoX + 0.062 * S, L.rearIoY - 0.014 * S, backFaceZ - 0.006 * S);
    const pwrSwitch = makeMesh('raid_rear_switch', makeRoundedBox(0.022 * S, 0.030 * S, 0.010 * S, 0.003 * S, 1, 2.6), matLedAccent);
    pwrSwitch.position.set(L.rearIoX + 0.012 * S, L.rearIoY - 0.014 * S, backFaceZ - 0.008 * S);
    animGroup.add(psuInlet, pwrSwitch);

    // Rear Spec / Compliance Decal Plate
    const rearSpecPlate = makeMesh('raid_rear_spec_plate', makeRoundedBox(L.specPlateW, L.specPlateH, 0.008 * S, 0.003 * S, 1, 2.6), matTrim);
    rearSpecPlate.position.set(L.specPlateX, L.specPlateY, backFaceZ - 0.002 * S);
    animGroup.add(rearSpecPlate);
    mountSurfaceDecal('raid_rear_spec_decal', rearSpecPlate, matRearDecal, [L.specPlateW * 0.94, L.specPlateH * 0.90], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 6. Top Surface Details + Optional Carry Handle Rack & Corner Shock Bumpers (structure knob)
    const topVentPanel = makeMesh(
        'raid_top_vent_panel',
        makeRecessedPanel(L.bodyW * 0.54, 0.010 * S, L.mainShellD * 0.56, 0.014 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' }),
        matTrim
    );
    topVentPanel.position.set(0, L.bodyTopY + 0.002 * S, -L.frontBezelD * 0.5);
    animGroup.add(topVentPanel);

    if (hasTopHandleRack) {
        const railSpanZ = L.mainShellD * 0.68;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.bodyW * 0.5 - 0.056 * S);
            const railPts = [
                [rx, L.bodyTopY - 0.006 * S, -L.frontBezelD * 0.5 - railSpanZ * 0.5],
                [rx, L.bodyTopY + L.handleH, -L.frontBezelD * 0.5 - railSpanZ * 0.42],
                [rx, L.bodyTopY + L.handleH, -L.frontBezelD * 0.5 + railSpanZ * 0.42],
                [rx, L.bodyTopY - 0.006 * S, -L.frontBezelD * 0.5 + railSpanZ * 0.5]
            ];
            const railGeo = makeTaperedTube(railPts, 0.011 * S, lodSeg(16, 10), lodSeg(10, 6), { profile: 'round', capEnds: true });
            const railMesh = markNamedPart(makeMesh(`raid_top_handle_${tag}`, railGeo, matMetal));
            animGroup.add(railMesh);
            railGeo.dispose();

            for (const sz of [-1, 1]) {
                const mountBlock = makeMesh(`raid_handle_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.032 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.6), matRubber);
                mountBlock.position.set(rx, L.bodyTopY + 0.004 * S, -L.frontBezelD * 0.5 + sz * railSpanZ * 0.5);
                animGroup.add(mountBlock);
            }
        }

        // Top magnetic dust-filter mesh trim frame + 4 upper corner shock bumpers
        const filterFrame = makeMesh('raid_top_filter_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.58, 0.008 * S, L.mainShellD * 0.60, 0.004 * S, 1, 2.6)), matMetal);
        filterFrame.position.set(0, L.bodyTopY + 0.009 * S, -L.frontBezelD * 0.5);
        animGroup.add(filterFrame);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bumper = makeMesh(`raid_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.5), matRubber);
                bumper.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.bodyTopY - 0.008 * S, sz * (L.bodyD * 0.5 - 0.012 * S));
                animGroup.add(bumper);
            }
        }
    }

    // 7. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (tray1Off) {
        addSocket('interior_socket', tray1Off, [0, 0, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('slot_1', animGroup, [L.rearIoX, L.rearIoY, backFaceZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_raid_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (tray1Off) {
        addAutoCollider(tray1Off, { name: 'col_raid_tray_1', type: 'box', parentNode: tray1Off, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}