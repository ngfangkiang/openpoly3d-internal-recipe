// Asset: leather_tool_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi artisan leather tool belt with articulated pouch flap, hammer loop & clip-on work light.
export const meta = {
    id: 'leather_tool_belt',
    name: 'Artisan Leather Tool Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'openable_pouch', 'tool_holster'],
    sceneTags: ['tool_belt', 'leather', 'wearable', 'crafting', 'artisan', 'workshop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_leather', options: ['saddle_leather', 'blacksmith_espresso', 'tactical_slate'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTools: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saddle Artisan Rig', values: { colorway: 'saddle_leather', fitClearance: 1.0, pouchCount: 3, hasTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Utility Belt', values: { colorway: 'saddle_leather', fitClearance: 0.9, pouchCount: 2, hasTools: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Blacksmith Rig', values: { colorway: 'blacksmith_espresso', fitClearance: 1.15, pouchCount: 4, hasTools: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Open Pouch', values: { colorway: 'tactical_slate', fitClearance: 1.05, pouchCount: 3, hasTools: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Workshop Belt', values: { colorway: 'blacksmith_espresso', fitClearance: 1.0, pouchCount: 4, hasTools: false, openAmount: 0.4, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['claw_hammer_hickory', 'brass_welder_goggles', 'artisan_leather_apron', 'workshop_toolbox_metal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_leather', 'blacksmith_espresso', 'tactical_slate'], 'saddle_leather');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const pouchCount = clampInt(options.pouchCount, 2, 4, 3);
    const hasTools = options.hasTools !== undefined ? Boolean(options.hasTools) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, hasTools, openAmount, nightMode, scale: S });

    const PALETTES = {
        saddle_leather: {
            leather: '#8C522B',
            trim: '#522E17',
            hardware: '#D4A24C',
            steel: '#9BA8B4',
            wood: '#B6814C',
            grip: '#C93B4B',
            tape: '#E6A82E',
            led: '#FF9E2C'
        },
        blacksmith_espresso: {
            leather: '#5A3A22',
            trim: '#362113',
            hardware: '#C98A3C',
            steel: '#76828E',
            wood: '#8F5D34',
            grip: '#3B8C5A',
            tape: '#D4A24C',
            led: '#FF9E2C'
        },
        tactical_slate: {
            leather: '#484E57',
            trim: '#2D323A',
            hardware: '#B8C4D0',
            steel: '#6B7684',
            wood: '#7A5434',
            grip: '#2F6FD6',
            tape: '#FF9E2C',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const beltRx = Math.max(0.185, (clr.torsoHalfW || 0.19) * 1.02) * fitClearance * S;
    const beltRz = Math.max(0.145, (clr.torsoDepth || 0.28) * 0.54) * fitClearance * S;

    const L = strictLayout({
        S,
        beltRx,
        beltRz,
        beltH: 0.068 * S,
        beltThick: 0.016 * S,
        pouchW: 0.148 * S,
        pouchH: 0.168 * S,
        pouchD: 0.068 * S,
        pouchY: -0.072 * S,
        holsterW: 0.136 * S,
        holsterH: 0.158 * S,
        holsterD: 0.058 * S,
        rRivet: 0.0085 * S,
        rRoller: 0.008 * S,
        rLoop: 0.0075 * S,
        rShaft: 0.0135 * S,
        rNail: 0.005 * S,
        rLens: 0.017 * S,
        rLed: 0.010 * S
    });

    const matLeather = makeMat('mat_leather_main', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_leather_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matInterior = makeMat('mat_pouch_interior', 'secondary_trim', {
        color: '#24160E', roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tool_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matWood = makeMat('mat_tool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matGrip = makeMat('mat_tool_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTape = makeMat('mat_tape_body', 'cloth_accent', {
        color: pal.tape, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_light_lens', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matLed = makeMat('mat_light_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalStampMat = makeCanvasDecal('mat_pouch_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3A1E0E';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.roundRect(w * 0.10, h * 0.14, w * 0.80, h * 0.72, w * 0.12);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.roundRect(w * 0.16, h * 0.21, w * 0.68, h * 0.58, w * 0.08);
        ctx.stroke();
        ctx.fillStyle = '#3A1E0E';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WORKSHOP', w * 0.5, h * 0.43, w * 0.58);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.15)}px monospace`;
        ctx.fillText('EST. 1984', w * 0.5, h * 0.66, w * 0.54);
    }, { width: 256, height: 160, roughness: 0.74, metalness: 0.08 });

    const decalTapeMat = makeCanvasDecal('mat_tape_dial', (ctx, w, h) => {
        ctx.fillStyle = '#2A2F36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5M', w * 0.5, h * 0.44, w * 0.56);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.fillText('LOCK', w * 0.5, h * 0.68, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_leather;
        if (matByName.mat_leather_main) matByName.mat_leather_main.color.set(p.leather);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.trim);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_tool_steel) matByName.mat_tool_steel.color.set(p.steel);
        if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.wood);
        if (matByName.mat_tool_grip) matByName.mat_tool_grip.color.set(p.grip);
        if (matByName.mat_tape_body) matByName.mat_tape_body.color.set(p.tape);
        if (matByName.mat_light_led) {
            matByName.mat_light_led.color.set(p.led);
            setDayEmissive(matByName.mat_light_led, p.led, 0.18);
            setNightEmissive(matByName.mat_light_led, p.led, 1.55);
        }
    });

    // Helper: evaluate point & outward yaw on the waist ellipse (ang = 0 is +Z front, +PI/2 is +X left)
    const evalBeltPt = (ang, radOff = 0) => [
        Math.sin(ang) * (L.beltRx + radOff),
        0,
        Math.cos(ang) * (L.beltRz + radOff)
    ];
    const evalBeltYaw = (ang) => Math.atan2(Math.sin(ang) / L.beltRx, Math.cos(ang) / L.beltRz);

    // 1. Primary Leather Waist Strap (Closed Elliptical Band)
    const beltPts = [];
    const ringSegs = 32;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        beltPts.push(evalBeltPt(a, 0));
    }
    const beltBandGeo = makeTaperedTube(beltPts, L.beltThick * 0.55, 48, 10, {
        closed: true, profile: 'strap', aspect: L.beltH / L.beltThick, normalHint: [0, 1, 0]
    });
    const beltBand = markNamedPart(makeMesh('belt_main_strap', beltBandGeo, matLeather));
    animGroup.add(beltBand);

    // Upper & lower stitched trim welts along the belt strap
    for (const [idx, ySign] of [-1, 1].entries()) {
        const weltPts = beltPts.map(([x, , z]) => [x * 1.03, ySign * (L.beltH * 0.42), z * 1.03]);
        const weltMesh = makeMesh(`belt_welt_${idx === 0 ? 'bot' : 'top'}`, makeTaperedTube(weltPts, 0.0042 * S, 40, 6, { closed: true }), matTrim);
        animGroup.add(weltMesh);
    }

    // Overlapping belt tongue & keeper loop on front-left (+X, +Z)
    const tonguePts = [];
    for (let i = 0; i <= 8; i++) {
        const a = 0.04 + (i / 8) * 0.56;
        tonguePts.push(evalBeltPt(a, L.beltThick * 0.72));
    }
    const beltTongue = makeMesh('belt_tongue_tip', makeTaperedTube(tonguePts, [0.008 * S, 0.007 * S, 0.005 * S], 14, 8, {
        profile: 'strap', aspect: (L.beltH * 0.84) / (0.014 * S), normalHint: [0, 1, 0]
    }), matTrim);
    animGroup.add(beltTongue);

    for (let i = 0; i < 4; i++) {
        const a = 0.24 + i * 0.085;
        const [ex, , ez] = evalBeltPt(a, L.beltThick * 1.05);
        const eyelet = makeMesh(`belt_eyelet_${i + 1}`, new THREE.TorusGeometry(0.0052 * S, 0.0022 * S, 6, 12), matHardware);
        eyelet.position.set(ex, 0, ez);
        eyelet.rotation.y = evalBeltYaw(a);
        animGroup.add(eyelet);
    }

    const keeperAng = 0.20;
    const [kx, , kz] = evalBeltPt(keeperAng, L.beltThick * 0.35);
    const keeperLoop = makeMesh('belt_keeper_loop', makeRoundedBox(0.024 * S, L.beltH * 1.18, L.beltThick * 2.1, 0.006 * S, 2, 2.4), matTrim);
    keeperLoop.position.set(kx, 0, kz);
    keeperLoop.rotation.y = evalBeltYaw(keeperAng);
    animGroup.add(keeperLoop);

    // 2. Hero Front Brass Roller Buckle (+Z) + Articulated Prong Pivot
    const buckleGroup = markNamedPart(makeGroup('front_buckle_assembly'));
    buckleGroup.position.set(0, 0, L.beltRz + L.beltThick * 0.62);
    animGroup.add(buckleGroup);

    const bkW = 0.082 * S;
    const bkH = L.beltH * 1.24;
    const bkT = 0.014 * S;
    const bkBarTop = makeMesh('buckle_bar_top', makeRoundedBox(bkW, bkT, bkT, 0.004 * S, 2, 2.4), matHardware);
    bkBarTop.position.set(0, bkH * 0.5 - bkT * 0.5, 0);
    const bkBarBot = makeMesh('buckle_bar_bot', makeRoundedBox(bkW, bkT, bkT, 0.004 * S, 2, 2.4), matHardware);
    bkBarBot.position.set(0, -bkH * 0.5 + bkT * 0.5, 0);
    const bkBarL = makeMesh('buckle_bar_l', makeRoundedBox(bkT, bkH, bkT, 0.004 * S, 2, 2.4), matHardware);
    bkBarL.position.set(bkW * 0.5 - bkT * 0.5, 0, 0);
    const bkBarR = makeMesh('buckle_bar_r', makeRoundedBox(bkT, bkH, bkT, 0.004 * S, 2, 2.4), matHardware);
    bkBarR.position.set(-bkW * 0.5 + bkT * 0.5, 0, 0);
    const bkRoller = makeMesh('buckle_roller', makeLatheProfile([
        [0, -bkH * 0.42], [L.rRoller, -bkH * 0.40], [L.rRoller, bkH * 0.40], [0, bkH * 0.42]
    ], 12), matHardware);
    bkRoller.position.set(bkW * 0.5 - bkT * 0.5, 0, 0.002 * S);
    buckleGroup.add(bkBarTop, bkBarBot, bkBarL, bkBarR, bkRoller);

    const buckleProngPivot = markNamedPart(mountPivotAtLocal('buckle_prong_pivot', buckleGroup, [-bkW * 0.5 + bkT * 0.5, 0, 0.002 * S], {
        role: 'buckle_prong', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 25] }
    }));
    const prongMesh = makeMesh('buckle_prong_pin', makeTaperedTube([[0, 0, 0], [bkW * 0.88, 0, 0.006 * S]], [0.0048 * S, 0.0032 * S], 8, 6), matHardware);
    buckleProngPivot.add(prongMesh);

    for (const [idx, ySign] of [-1, 1].entries()) {
        const rivet = makeMesh(`buckle_rivet_${idx + 1}`, new THREE.SphereGeometry(L.rRivet, 10, 8), matHardware);
        rivet.scale.set(1, 1, 0.55);
        rivet.position.set(-bkW * 0.72, ySign * (L.beltH * 0.24), -0.002 * S);
        buckleGroup.add(rivet);
    }

    // 3. Back Quilted Lumbar Support Pad (-Z) for rich back_34 & top_down silhouette
    const lumbarGroup = markNamedPart(makeGroup('lumbar_support_pad'));
    lumbarGroup.position.set(0, 0.004 * S, -(L.beltRz + L.beltThick * 0.22));
    animGroup.add(lumbarGroup);

    const lumbarBase = makeMesh('lumbar_pad_base', makeRoundedBox(L.beltRx * 1.48, L.beltH * 1.62, 0.028 * S, 0.012 * S, 2, 2.5), matTrim);
    lumbarGroup.add(lumbarBase);
    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(`lumbar_quilt_rib_${i + 2}`, makeRoundedBox(L.beltRx * 0.36, L.beltH * 1.32, 0.014 * S, 0.006 * S, 2, 2.4), matLeather);
        rib.position.set(i * L.beltRx * 0.44, 0, -0.014 * S);
        lumbarGroup.add(rib);
    }

    // Twin Brass Gear D-Rings on rear hips
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dAng = Math.PI - sgn * 0.62;
        const [dx, , dz] = evalBeltPt(dAng, L.beltThick * 0.75);
        const dTab = makeMesh(`rear_dring_tab_${side}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.3), matTrim);
        dTab.position.set(dx, -0.026 * S, dz);
        dTab.rotation.y = evalBeltYaw(dAng);
        const dRing = makeMesh(`rear_dring_loop_${side}`, new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 14), matHardware);
        dRing.position.set(dx, -0.052 * S, dz);
        dRing.rotation.y = evalBeltYaw(dAng);
        animGroup.add(dTab, dRing);
    }

    // 4. Right-Front (-X, +Z) Main Flapped Utility Pouch + Hinged lid_pivot
    const rightAng = -0.92;
    const [rxP, , rzP] = evalBeltPt(rightAng, L.beltThick * 0.55);
    const rightYaw = evalBeltYaw(rightAng);

    const mainPouchGroup = markNamedPart(makeGroup('main_utility_pouch'));
    mainPouchGroup.position.set(rxP, 0, rzP);
    mainPouchGroup.rotation.y = rightYaw;
    animGroup.add(mainPouchGroup);

    // Belt hanger loop connecting pouch solidly to strap
    const mainHanger = makeMesh('main_pouch_hanger', makeRoundedBox(L.pouchW * 0.76, L.beltH * 1.24, 0.028 * S, 0.008 * S, 2, 2.4), matTrim);
    mainHanger.position.set(0, 0.004 * S, -0.004 * S);
    mainPouchGroup.add(mainHanger);

    // Recessed open-top pouch cavity (honors Openable-Aperture Law)
    const pouchBody = markNamedPart(makeMesh('main_pouch_body', makeRecessedPanel(
        L.pouchW, L.pouchH, L.pouchD, 0.014 * S, L.pouchH * 0.42, 0.010 * S, { upAxis: '+y' }
    ), matLeather));
    pouchBody.position.set(0, L.pouchY, L.pouchD * 0.46);
    mainPouchGroup.add(pouchBody);

    const pouchLiner = makeMesh('main_pouch_cavity_liner', makeRoundedBox(
        L.pouchW - 0.032 * S, L.pouchH * 0.36, L.pouchD - 0.032 * S, 0.006 * S, 2, 2.2
    ), matInterior);
    pouchLiner.position.set(0, L.pouchY + L.pouchH * 0.24, L.pouchD * 0.46);
    mainPouchGroup.add(pouchLiner);

    // Articulated Pouch Flap (`lid_pivot` at upper-rear rim, zeroed rest pose, openAmount sunk in offset group)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', mainPouchGroup, [
        0, L.pouchY + L.pouchH * 0.50, L.pouchD * 0.08
    ], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const flapTop = makeMesh('pouch_flap_crown', makeRoundedBox(L.pouchW * 1.04, 0.016 * S, L.pouchD * 1.06, 0.007 * S, 2, 2.4), matTrim);
    flapTop.position.set(0, 0.006 * S, L.pouchD * 0.44);
    const flapFront = markNamedPart(makeMesh('pouch_flap_front', makeRoundedBox(L.pouchW * 1.02, L.pouchH * 0.56, 0.015 * S, 0.007 * S, 2, 2.4), matLeather));
    flapFront.position.set(0, -L.pouchH * 0.24, L.pouchD * 0.92);
    const flapClasp = makeMesh('pouch_flap_snap', makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.014 * S, 0.007 * S], [0.010 * S, 0.011 * S], [0, 0.012 * S]
    ], 12), matHardware);
    flapClasp.rotation.x = Math.PI * 0.5;
    flapClasp.position.set(0, -L.pouchH * 0.42, L.pouchD * 0.98);
    lidOpenOffset.add(flapTop, flapFront, flapClasp);

    // Embossed workshop stamp decal on outer flap face
    mountSurfaceDecal('pouch_flap_stamp', flapFront, decalStampMat, [L.pouchW * 0.66, L.pouchH * 0.24], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.012 * S], parent: lidOpenOffset
    });

    // Conditional Front Mini Nail Pocket & Tape Measure (pouchCount >= 3)
    if (pouchCount >= 3) {
        const miniPocket = makeMesh('main_pouch_nail_pocket', makeRoundedBox(L.pouchW * 0.72, L.pouchH * 0.42, 0.030 * S, 0.008 * S, 2, 2.4), matTrim);
        miniPocket.position.set(0, L.pouchY - L.pouchH * 0.22, L.pouchD * 0.98);
        mainPouchGroup.add(miniPocket);

        for (const [idx, xOff] of [-0.036 * S, 0.036 * S].entries()) {
            const rv = makeMesh(`mini_pocket_rivet_${idx + 1}`, new THREE.SphereGeometry(L.rRivet * 0.85, 8, 6), matHardware);
            rv.position.set(xOff, L.pouchY - L.pouchH * 0.06, L.pouchD * 1.15);
            mainPouchGroup.add(rv);
        }

        if (hasTools) {
            for (let i = -1; i <= 1; i++) {
                const nail = makeMesh(`steel_nail_${i + 2}`, makeLatheProfile([
                    [0, 0], [L.rNail * 0.6, 0], [L.rNail * 0.6, 0.044 * S],
                    [L.rNail * 1.7, 0.046 * S], [L.rNail * 1.7, 0.052 * S], [0, 0.053 * S]
                ], 8), matSteel);
                nail.position.set(i * 0.018 * S, L.pouchY - L.pouchH * 0.06, L.pouchD * 0.98);
                nail.rotation.z = (rand() - 0.5) * 0.14;
                mainPouchGroup.add(nail);
            }
        }

        // Clip-on Tape Measure on front-right hip
        const tapeAng = -0.42;
        const [tx, , tz] = evalBeltPt(tapeAng, L.beltThick * 1.15);
        const tapeGroup = markNamedPart(makeGroup('tape_measure_unit'));
        tapeGroup.position.set(tx, -0.022 * S, tz);
        tapeGroup.rotation.y = evalBeltYaw(tapeAng);
        animGroup.add(tapeGroup);

        const tapeClip = makeMesh('tape_belt_clip', makeRoundedBox(0.022 * S, 0.046 * S, 0.018 * S, 0.004 * S, 2, 2.2), matSteel);
        tapeClip.position.set(0, 0.016 * S, -0.014 * S);
        const tapeBody = makeMesh('tape_measure_case', makeRoundedBox(0.064 * S, 0.064 * S, 0.036 * S, 0.016 * S, 2, 2.5), matTape);
        tapeBody.position.set(0, -0.008 * S, 0.014 * S);
        const tapeStop = makeMesh('tape_hook_stop', makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.2), matSteel);
        tapeStop.position.set(0.032 * S, -0.026 * S, 0.014 * S);
        tapeGroup.add(tapeClip, tapeBody, tapeStop);

        mountSurfaceDecal('tape_dial_decal', tapeBody, decalTapeMat, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: tapeGroup
        });
    }

    // 5. Left-Front (+X, +Z) Dual-Tier Tool Holster & Articulated Hammer Loop
    const leftAng = 0.88;
    const [lxP, , lzP] = evalBeltPt(leftAng, L.beltThick * 0.55);
    const leftYaw = evalBeltYaw(leftAng);

    const holsterGroup = markNamedPart(makeGroup('left_tool_holster'));
    holsterGroup.position.set(lxP, 0, lzP);
    holsterGroup.rotation.y = leftYaw;
    animGroup.add(holsterGroup);

    const holsterHanger = makeMesh('holster_belt_hanger', makeRoundedBox(L.holsterW * 0.78, L.beltH * 1.24, 0.028 * S, 0.008 * S, 2, 2.4), matTrim);
    holsterHanger.position.set(0, 0.004 * S, -0.004 * S);
    const holsterBack = makeMesh('holster_back_tier', makeRoundedBox(L.holsterW, L.holsterH, L.holsterD * 0.65, 0.012 * S, 2, 2.4), matLeather);
    holsterBack.position.set(0, L.pouchY, L.holsterD * 0.32);
    const holsterFront = makeMesh('holster_front_tier', makeRoundedBox(L.holsterW * 0.86, L.holsterH * 0.72, L.holsterD * 0.58, 0.011 * S, 2, 2.4), matTrim);
    holsterFront.position.set(0, L.pouchY - L.holsterH * 0.14, L.holsterD * 0.82);
    holsterGroup.add(holsterHanger, holsterBack, holsterFront);

    for (const [idx, pos] of [
        [-L.holsterW * 0.34, L.pouchY + L.holsterH * 0.14, L.holsterD * 1.12],
        [L.holsterW * 0.34, L.pouchY + L.holsterH * 0.14, L.holsterD * 1.12],
        [-L.holsterW * 0.34, L.pouchY - L.holsterH * 0.36, L.holsterD * 1.12],
        [L.holsterW * 0.34, L.pouchY - L.holsterH * 0.36, L.holsterD * 1.12]
    ].entries()) {
        const rv = makeMesh(`holster_rivet_${idx + 1}`, new THREE.SphereGeometry(L.rRivet * 0.9, 8, 6), matHardware);
        rv.position.set(pos[0], pos[1], pos[2]);
        holsterGroup.add(rv);
    }

    // Articulated Steel Hammer Loop Pivot on Left Hip (+X)
    const loopAng = 1.62;
    const [hx, , hz] = evalBeltPt(loopAng, L.beltThick * 0.85);
    const hammerMount = makeMesh('hammer_loop_plate', makeRoundedBox(0.056 * S, 0.072 * S, 0.016 * S, 0.006 * S, 2, 2.4), matTrim);
    hammerMount.position.set(hx, -0.010 * S, hz);
    hammerMount.rotation.y = evalBeltYaw(loopAng);
    animGroup.add(hammerMount);

    const hammerLoopPivot = markNamedPart(mountPivotAtLocal('hammer_loop_pivot', animGroup, [hx, -0.032 * S, hz], {
        role: 'tool_loop_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-15, 15] }
    }));
    const hammerLoopOffset = makeOffsetGroup(hammerLoopPivot, 'hammer_loop_yaw', { rot: [0, evalBeltYaw(loopAng), 0] });

    const loopPts = [
        [-0.022 * S, 0, 0], [-0.026 * S, -0.016 * S, 0.036 * S],
        [0, -0.022 * S, 0.048 * S], [0.026 * S, -0.016 * S, 0.036 * S], [0.022 * S, 0, 0]
    ];
    const loopBar = makeMesh('hammer_steel_loop', makeTaperedTube(loopPts, L.rLoop, 16, 8), matSteel);
    hammerLoopOffset.add(loopBar);

    // Holstered Hand Tools (Claw Hammer, Screwdriver, Wrench) when hasTools === true
    if (hasTools) {
        // Claw Hammer resting vertically in the steel loop
        const hammerGroup = markNamedPart(makeGroup('claw_hammer_prop'));
        hammerGroup.position.set(0, 0.010 * S, 0.026 * S);
        hammerGroup.rotation.z = (rand() - 0.5) * 0.06;
        hammerLoopOffset.add(hammerGroup);

        const hShaft = makeMesh('hammer_wood_handle', makeLatheProfile([
            [0, -0.22 * S], [L.rShaft * 1.15, -0.21 * S], [L.rShaft * 1.05, -0.14 * S],
            [L.rShaft * 0.90, -0.04 * S], [L.rShaft * 0.96, 0.02 * S], [0, 0.025 * S]
        ], 12), matWood);
        const hGrip = makeMesh('hammer_rubber_grip', makeLatheProfile([
            [0, -0.222 * S], [L.rShaft * 1.24, -0.212 * S], [L.rShaft * 1.16, -0.115 * S], [0, -0.112 * S]
        ], 12), matGrip);
        const hHead = makeMesh('hammer_iron_head', makeRoundedBox(0.032 * S, 0.030 * S, 0.104 * S, 0.008 * S, 2, 2.3), matSteel);
        hHead.position.set(0, 0.024 * S, 0.006 * S);
        const hFace = makeMesh('hammer_strike_face', makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.017 * S, 0.022 * S], [0, 0.024 * S]
        ], 12), matSteel);
        hFace.rotation.x = Math.PI * 0.5;
        hFace.position.set(0, 0.024 * S, 0.046 * S);
        const hClaw = makeMesh('hammer_claw_tine', makeTaperedTube([
            [0, 0.024 * S, -0.038 * S], [0, 0.016 * S, -0.064 * S], [0, -0.004 * S, -0.080 * S]
        ], [0.012 * S, 0.008 * S, 0.004 * S], 10, 6, { profile: 'strap', aspect: 2.1, normalHint: [1, 0, 0] }), matSteel);
        hammerGroup.add(hShaft, hGrip, hHead, hFace, hClaw);

        // Flathead Screwdriver tucked into left holster
        const driverGroup = makeGroup('screwdriver_prop');
        driverGroup.position.set(-0.028 * S, L.pouchY + L.holsterH * 0.42, L.holsterD * 0.56);
        driverGroup.rotation.z = 0.08;
        holsterGroup.add(driverGroup);

        const dBlade = makeMesh('screwdriver_shaft', makeLatheProfile([
            [0, -0.055 * S], [0.0045 * S, -0.055 * S], [0.0045 * S, 0.016 * S], [0, 0.018 * S]
        ], 8), matSteel);
        const dHandle = makeMesh('screwdriver_handle', makeLatheProfile([
            [0, 0.014 * S], [0.013 * S, 0.020 * S], [0.015 * S, 0.058 * S],
            [0.012 * S, 0.086 * S], [0.014 * S, 0.104 * S], [0, 0.108 * S]
        ], 10), matGrip);
        driverGroup.add(dBlade, dHandle);

        // Open-End Wrench tucked beside screwdriver
        const wrenchPts = [
            [-0.012 * S, -0.05 * S], [0.012 * S, -0.05 * S], [0.012 * S, 0.052 * S],
            [0.024 * S, 0.066 * S], [0.020 * S, 0.094 * S], [0.009 * S, 0.094 * S],
            [0.009 * S, 0.074 * S], [-0.009 * S, 0.074 * S], [-0.009 * S, 0.094 * S],
            [-0.020 * S, 0.094 * S], [-0.024 * S, 0.066 * S], [-0.012 * S, 0.052 * S]
        ];
        const wrenchMesh = makeMesh('steel_wrench_prop', makeBeveledExtrude(wrenchPts, 0.009 * S, 0.0025 * S, { axis: 'z' }), matSteel);
        wrenchMesh.position.set(0.028 * S, L.pouchY + L.holsterH * 0.44, L.holsterD * 0.46);
        wrenchMesh.rotation.z = -0.07;
        holsterGroup.add(wrenchMesh);
    }

    // 6. Optional Rear-Left Caliper/Utility Sheath (pouchCount >= 4)
    if (pouchCount >= 4) {
        const rearAng = 2.38;
        const [bx, , bz] = evalBeltPt(rearAng, L.beltThick * 0.65);
        const rearSheath = markNamedPart(makeGroup('rear_utility_sheath'));
        rearSheath.position.set(bx, -0.048 * S, bz);
        rearSheath.rotation.y = evalBeltYaw(rearAng);
        animGroup.add(rearSheath);

        const sheathBody = makeMesh('rear_sheath_body', makeRoundedBox(0.076 * S, 0.126 * S, 0.038 * S, 0.010 * S, 2, 2.4), matLeather);
        const sheathStrap = makeMesh('rear_sheath_band', makeRoundedBox(0.082 * S, 0.024 * S, 0.044 * S, 0.005 * S, 2, 2.3), matTrim);
        sheathStrap.position.set(0, 0.018 * S, 0);
        const sheathStud = makeMesh('rear_sheath_stud', new THREE.SphereGeometry(L.rRivet, 8, 6), matHardware);
        sheathStud.position.set(0, 0.018 * S, 0.023 * S);
        rearSheath.add(sheathBody, sheathStrap, sheathStud);
    }

    // 7. Rear-Right Clip-On LED Work Light (Localized Emissive Focal Accent for Night View)
    const lightAng = -2.28;
    const [wx, , wz] = evalBeltPt(lightAng, L.beltThick * 0.95);
    const workLightGroup = markNamedPart(makeGroup('clip_on_work_light'));
    workLightGroup.position.set(wx, -0.016 * S, wz);
    workLightGroup.rotation.y = evalBeltYaw(lightAng);
    animGroup.add(workLightGroup);

    const lightClip = makeMesh('work_light_clip', makeRoundedBox(0.024 * S, 0.048 * S, 0.018 * S, 0.004 * S, 2, 2.2), matSteel);
    lightClip.position.set(0, 0.014 * S, -0.012 * S);
    const lightBody = makeMesh('work_light_housing', makeRoundedBox(0.052 * S, 0.068 * S, 0.034 * S, 0.011 * S, 2, 2.4), matSteel);
    lightBody.position.set(0, -0.008 * S, 0.012 * S);
    const lightBezel = makeMesh('work_light_bezel', new THREE.TorusGeometry(L.rLens * 1.05, 0.004 * S, 8, 16), matHardware);
    lightBezel.position.set(0, -0.006 * S, 0.029 * S);
    const lightLed = makeMesh('work_light_led_core', new THREE.SphereGeometry(L.rLed, 12, 10), matLed, false);
    lightLed.scale.set(1, 1, 0.45);
    lightLed.position.set(0, -0.006 * S, 0.027 * S);
    const lightLens = makeMesh('work_light_lens', new THREE.SphereGeometry(L.rLens, 12, 10), matGlass, false);
    lightLens.scale.set(1, 1, 0.35);
    lightLens.position.set(0, -0.006 * S, 0.031 * S);
    workLightGroup.add(lightClip, lightBody, lightBezel, lightLed, lightLens);

    // Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', mainPouchGroup, [0, L.pouchY + L.pouchH * 0.25, L.pouchD * 0.46], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('tool_slot_l', hammerLoopOffset, [0, -0.010 * S, 0.026 * S], [0, 0, 0], {
        accepts: ['tool', 'weapon_melee']
    });

    addCollider({
        name: 'col_belt_waist', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, 0],
        halfExtents: [L.beltRx + 0.05 * S, 0.08 * S, L.beltRz + 0.05 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pouch_right', type: 'box', parentNode: mainPouchGroup,
        center: [0, L.pouchY, L.pouchD * 0.5],
        halfExtents: [L.pouchW * 0.55, L.pouchH * 0.55, L.pouchD * 0.65],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_holster_left', type: 'box', parentNode: holsterGroup,
        center: [0, L.pouchY, L.holsterD * 0.5],
        halfExtents: [L.holsterW * 0.55, L.holsterH * 0.55, L.holsterD * 0.65],
        layer: 'equipment'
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