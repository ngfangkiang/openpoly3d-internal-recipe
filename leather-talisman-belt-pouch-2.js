// Asset: leather_talisman_belt_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'leather_talisman_belt_pouch',
    name: 'Leather Talisman Belt Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_belt', 'openable_flap', 'talisman_charm'],
    sceneTags: ['pouch', 'belt', 'talisman', 'leather', 'wearable', 'fantasy', 'rpg'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_saddle', options: ['aged_saddle', 'arcane_indigo', 'ranger_moss'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasSideVial: { type: 'boolean', group: 'structure', default: true },
        hasTalismanCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Saddle Talisman Pouch', values: { colorway: 'aged_saddle', fitClearance: 1.0, scale: 1.0, openAmount: 0.0, hasSideVial: true, hasTalismanCharm: true, nightMode: false } },
        compact_min: { label: 'Compact Belt Satchel', values: { colorway: 'aged_saddle', fitClearance: 0.9, scale: 0.85, openAmount: 0.0, hasSideVial: false, hasTalismanCharm: false, nightMode: false } },
        grand_max: { label: 'Grand Alchemist Pack', values: { colorway: 'ranger_moss', fitClearance: 1.15, scale: 1.2, openAmount: 0.3, hasSideVial: true, hasTalismanCharm: true, nightMode: false } },
        night_or_state: { label: 'Arcane Night Open', values: { colorway: 'arcane_indigo', fitClearance: 1.05, scale: 1.05, openAmount: 0.7, hasSideVial: true, hasTalismanCharm: true, nightMode: true } },
        alt_silhouette: { label: 'Ranger Charm Pouch', values: { colorway: 'ranger_moss', fitClearance: 1.0, scale: 0.95, openAmount: 0.2, hasSideVial: false, hasTalismanCharm: true, nightMode: false } }
    },
    relatedAssets: ['runic_leather_belt', 'alchemist_elixir_vial', 'brass_ward_talisman', 'ranger_field_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_saddle', 'arcane_indigo', 'ranger_moss'], 'aged_saddle');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideVial = options.hasSideVial !== undefined ? Boolean(options.hasSideVial) : true;
    const hasTalismanCharm = options.hasTalismanCharm !== undefined ? Boolean(options.hasTalismanCharm) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, openAmount, hasSideVial, hasTalismanCharm, nightMode });

    const PALETTES = {
        aged_saddle: { leather: '#7B4A28', leatherDark: '#4D2C16', brass: '#D4A24C', cloth: '#9E303D', parchment: '#E8D6B5', core: '#FF9E2C', glass: '#8FD3F4' },
        arcane_indigo: { leather: '#343D63', leatherDark: '#222742', brass: '#C8B074', cloth: '#5B3475', parchment: '#E3D9C6', core: '#00E5FF', glass: '#9CE5FF' },
        ranger_moss: { leather: '#3C5942', leatherDark: '#263B2B', brass: '#CFA052', cloth: '#7A4C2C', parchment: '#E5D8BC', core: '#72F5A8', glass: '#A2E8D1' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_saddle;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        pouchW: 0.22 * S,
        pouchH: 0.24 * S,
        pouchD: 0.11 * S,
        backThick: 0.018 * S,
        mountGapZ: Math.max(0.016 * S, (clr.mountZ || 0.014) * S * fitClearance),
        hingeTopY: 0.105 * S,
        flapDropH: 0.155 * S,
        rRivets: 0.009 * S,
        rBezel: 0.036 * S,
        rGem: 0.018 * S,
        rVial: 0.024 * S,
        rScroll: 0.016 * S
    });

    const matLeather = makeMat('mat_leather_main', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matLeatherDark = makeMat('mat_leather_dark', 'secondary_trim', {
        color: pal.leatherDark, roughness: 0.76, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_cloth_accent', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_parchment_cork', 'wood_natural', {
        color: pal.parchment, roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_talisman_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.15,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('decal_talisman_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = '#241812';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.64;
            const py = cy + Math.sin(a) * rad * 0.64;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.64);
        ctx.lineTo(cx, cy + rad * 0.64);
        ctx.moveTo(cx - rad * 0.55, cy - rad * 0.18);
        ctx.lineTo(cx + rad * 0.55, cy + rad * 0.18);
        ctx.moveTo(cx + rad * 0.55, cy - rad * 0.18);
        ctx.lineTo(cx - rad * 0.55, cy + rad * 0.18);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_saddle;
        if (matByName.mat_leather_main) matByName.mat_leather_main.color.set(p.leather);
        if (matByName.mat_leather_dark) matByName.mat_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_cloth_accent) matByName.mat_cloth_accent.color.set(p.cloth);
        if (matByName.mat_parchment_cork) matByName.mat_parchment_cork.color.set(p.parchment);
        if (matByName.mat_vial_glass) matByName.mat_vial_glass.color.set(p.glass);
        if (matByName.mat_talisman_core) {
            matByName.mat_talisman_core.color.set(p.core);
            setDayEmissive(matByName.mat_talisman_core, p.core, 0.28);
            setNightEmissive(matByName.mat_talisman_core, p.core, 1.45);
        }
        if (matByName.decal_talisman_seal) {
            setDayEmissive(matByName.decal_talisman_seal, p.core, 0.12);
            setNightEmissive(matByName.decal_talisman_seal, p.core, 1.15);
        }
    });

    // 1. Static Belt-Mount Backplate & Rear Belt Loops on animGroup (mounting face at z = 0 facing -Z)
    const backplate = markNamedPart(makeMesh('belt_backplate', makeRoundedBox(L.pouchW * 0.94, L.pouchH * 0.96, L.backThick, 0.008 * S, 2, 2.3), matLeatherDark));
    backplate.position.set(0, 0, L.backThick * 0.5);
    animGroup.add(backplate);

    const loopHalfX = L.pouchW * 0.30;
    const loopPts = (sx) => [
        [sx, 0.088 * S, 0.004 * S],
        [sx, 0.072 * S, -0.022 * S],
        [sx, 0.0, -0.028 * S],
        [sx, -0.072 * S, -0.022 * S],
        [sx, -0.088 * S, 0.004 * S]
    ];
    for (const [idx, sx] of [-loopHalfX, loopHalfX].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const loopMesh = markNamedPart(makeMesh(`belt_loop_${tag}`, makeTaperedTube(loopPts(sx), [0.015 * S, 0.015 * S], 12, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] }), matLeatherDark));
        animGroup.add(loopMesh);
        for (const [rIdx, ry] of [0.082 * S, -0.082 * S].entries()) {
            const riv = makeMesh(`belt_rivet_${tag}_${rIdx}`, makeLatheProfile([[0, 0], [L.rRivets, 0], [L.rRivets * 0.9, 0.006 * S], [0, 0.008 * S]], 10), matBrass);
            riv.rotation.x = -Math.PI * 0.5;
            riv.position.set(sx, ry, 0.002 * S);
            animGroup.add(riv);
        }
    }

    const brassBar = markNamedPart(makeMesh('belt_brass_bar', makeRoundedBox(L.pouchW * 0.82, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass));
    brassBar.position.set(0, L.hingeTopY * 0.92, L.mountGapZ * 0.72);
    animGroup.add(brassBar);

    const rearTag = makeMesh('pouch_rear_maker_tag', makeRoundedBox(0.068 * S, 0.036 * S, 0.008 * S, 0.004 * S, 2, 2.2), matBrass);
    rearTag.position.set(0, -0.012 * S, -0.003 * S);
    animGroup.add(rearTag);

    // 2. Articulated Pouch Sway Pivot (strict -4 deg negative X cap prevents torso penetration)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.hingeTopY, L.mountGapZ], {
        role: 'pouch_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-8, 8] }
    }));

    const bodyCenterY = -L.pouchH * 0.48;
    const bodyCenterZ = L.pouchD * 0.5;

    // True recessed leather body cavity (openable aperture compliant)
    const pouchBody = markNamedPart(makeMesh('pouch_body_shell', makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.016 * S, L.pouchD * 0.62, 0.014 * S, { upAxis: '+y' }), matLeather));
    pouchBody.position.set(0, bodyCenterY, bodyCenterZ);
    packSwayPivot.add(pouchBody);

    const innerLiner = makeMesh('pouch_inner_liner', makeRoundedBox(L.pouchW - 0.036 * S, L.pouchH * 0.68, L.pouchD - 0.034 * S, 0.008 * S, 2, 2.2), matCloth);
    innerLiner.position.set(0, bodyCenterY - 0.022 * S, bodyCenterZ);
    packSwayPivot.add(innerLiner);

    // Interior rolled talisman scroll visible when flap opens
    const scrollMesh = markNamedPart(makeMesh('interior_scroll', makeLatheProfile([
        [0, -0.068 * S], [L.rScroll, -0.068 * S], [L.rScroll * 1.04, 0], [L.rScroll, 0.068 * S], [0, 0.068 * S]
    ], 12), matParchment));
    scrollMesh.rotation.set(0.05, 0.08, Math.PI * 0.5 + (rand() - 0.5) * 0.06);
    scrollMesh.position.set(-0.008 * S, bodyCenterY + L.pouchH * 0.34, bodyCenterZ);
    packSwayPivot.add(scrollMesh);

    const scrollBand = makeMesh('interior_scroll_band', makeLatheProfile([
        [0, -0.014 * S], [L.rScroll * 1.16, -0.014 * S], [L.rScroll * 1.16, 0.014 * S], [0, 0.014 * S]
    ], 12), matCloth);
    scrollBand.rotation.copy(scrollMesh.rotation);
    scrollBand.position.copy(scrollMesh.position);
    packSwayPivot.add(scrollBand);

    // Reinforced darker leather lower gusset boot (stepped proud to avoid Z-fighting)
    const bottomGusset = markNamedPart(makeMesh('pouch_bottom_gusset', makeRoundedBox(L.pouchW + 0.012 * S, L.pouchH * 0.34, L.pouchD + 0.012 * S, 0.018 * S, 2, 2.4, 0.96), matLeatherDark));
    bottomGusset.position.set(0, bodyCenterY - L.pouchH * 0.35, bodyCenterZ);
    packSwayPivot.add(bottomGusset);

    // Sculpted side leather piping ribs
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const px = sgn * (L.pouchW * 0.5 + 0.002 * S);
        const piping = makeMesh(`pouch_piping_${tag}`, makeTaperedTube([
            [px, bodyCenterY + L.pouchH * 0.44, bodyCenterZ + L.pouchD * 0.36],
            [px, bodyCenterY, bodyCenterZ + L.pouchD * 0.40],
            [px, bodyCenterY - L.pouchH * 0.44, bodyCenterZ + L.pouchD * 0.34]
        ], [0.008 * S, 0.009 * S, 0.008 * S], 10, 8), matLeatherDark);
        packSwayPivot.add(piping);

        const cornerRiv = makeMesh(`pouch_rivet_${tag}`, makeLatheProfile([[0, 0], [L.rRivets, 0], [L.rRivets * 0.85, 0.006 * S], [0, 0.008 * S]], 10), matBrass);
        cornerRiv.rotation.x = Math.PI * 0.5;
        cornerRiv.position.set(sgn * L.pouchW * 0.38, bodyCenterY - L.pouchH * 0.36, L.pouchD + 0.005 * S);
        packSwayPivot.add(cornerRiv);
    }

    // Front central buckle strap assembly on pouch body
    const frontStrap = markNamedPart(makeMesh('pouch_front_strap', makeRoundedBox(0.036 * S, L.pouchH * 0.56, 0.012 * S, 0.004 * S, 2, 2.2), matLeatherDark));
    frontStrap.position.set(0, bodyCenterY - L.pouchH * 0.14, L.pouchD + 0.004 * S);
    packSwayPivot.add(frontStrap);

    const bucklePts = [
        [-0.024 * S, -0.020 * S], [0.024 * S, -0.020 * S], [0.024 * S, 0.020 * S], [-0.024 * S, 0.020 * S]
    ];
    const buckleHole = [
        [-0.014 * S, -0.011 * S], [0.014 * S, -0.011 * S], [0.014 * S, 0.011 * S], [-0.014 * S, 0.011 * S]
    ];
    const buckleFrame = markNamedPart(makeMesh('pouch_buckle_frame', makeBeveledExtrude(bucklePts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, holes: [buckleHole] }), matBrass));
    buckleFrame.position.set(0, bodyCenterY - L.pouchH * 0.10, L.pouchD + 0.012 * S);
    packSwayPivot.add(buckleFrame);

    const bucklePin = makeMesh('pouch_buckle_pin', makeRoundedBox(0.006 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.2), matBrass);
    bucklePin.position.set(0, bodyCenterY - L.pouchH * 0.10, L.pouchD + 0.016 * S);
    packSwayPivot.add(bucklePin);

    const strapKeeper = makeMesh('pouch_strap_keeper', makeRoundedBox(0.044 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3), matBrass);
    strapKeeper.position.set(0, bodyCenterY - L.pouchH * 0.28, L.pouchD + 0.008 * S);
    packSwayPivot.add(strapKeeper);

    // 3. Articulated Flap Lid Pivot (hinged at upper-rear rim; preview openAmount sunk via makeOffsetGroup)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, 0.006 * S, 0.004 * S], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_open_offset', { rot: [-openAmount * (Math.PI * 0.56), 0, 0] });

    // Top curved leather hinge arch spanning from rear pivot over top of pouch to front face
    const archPts = [
        [0, -0.004 * S, 0.0],
        [0, 0.016 * S, L.pouchD * 0.35],
        [0, 0.018 * S, L.pouchD * 0.78],
        [0, -0.004 * S, L.pouchD + 0.010 * S]
    ];
    const flapArch = markNamedPart(makeMesh('flap_arch_top', makeTaperedTube(archPts, [L.pouchW * 0.50, L.pouchW * 0.51, L.pouchW * 0.51, L.pouchW * 0.49], 12, 8, {
        profile: 'strap', aspect: 0.11, normalHint: [0, 1, 0]
    }), matLeather));
    flapOffset.add(flapArch);

    // Tapered V-pointed stylized leather front flap shield
    const fw = L.pouchW * 0.51;
    const fh = L.flapDropH;
    const flapShieldPts = [
        [-fw, 0.006 * S],
        [fw, 0.006 * S],
        [fw * 0.94, -fh * 0.62],
        [0, -fh],
        [-fw * 0.94, -fh * 0.62]
    ];
    const flapShield = markNamedPart(makeMesh('flap_front_shield', makeBeveledExtrude(flapShieldPts, 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }), matLeather));
    flapShield.position.set(0, -0.004 * S, L.pouchD + 0.012 * S);
    flapOffset.add(flapShield);

    // Contrasting stitched leather trim band inset on flap
    const trimScale = 0.84;
    const flapTrimPts = flapShieldPts.map(([x, y]) => [x * trimScale, y * trimScale - 0.006 * S]);
    const flapTrim = makeMesh('flap_trim_band', makeBeveledExtrude(flapTrimPts, 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), matLeatherDark);
    flapTrim.position.set(0, -0.004 * S, L.pouchD + 0.022 * S);
    flapOffset.add(flapTrim);

    // Lower clasp tongue & brass finial
    const claspTongue = makeMesh('flap_clasp_tongue', makeRoundedBox(0.030 * S, 0.044 * S, 0.010 * S, 0.004 * S, 2, 2.2), matLeatherDark);
    claspTongue.position.set(0, -fh - 0.008 * S, L.pouchD + 0.016 * S);
    flapOffset.add(claspTongue);

    const claspTip = makeMesh('flap_clasp_tip', makeRoundedBox(0.034 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBrass);
    claspTip.position.set(0, -fh - 0.028 * S, L.pouchD + 0.017 * S);
    flapOffset.add(claspTip);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const fRiv = makeMesh(`flap_rivet_${tag}`, makeLatheProfile([[0, 0], [L.rRivets * 1.1, 0], [L.rRivets * 0.9, 0.007 * S], [0, 0.009 * S]], 10), matBrass);
        fRiv.rotation.x = Math.PI * 0.5;
        fRiv.position.set(sgn * L.pouchW * 0.36, -0.024 * S, L.pouchD + 0.026 * S);
        flapOffset.add(fRiv);
    }

    // Centerpiece Talisman Medallion Bezel + Circular Rune Decal + Standard Energy Core Pivot
    const medallionY = -fh * 0.44;
    const medallionZ = L.pouchD + 0.029 * S;
    const bezelMesh = markNamedPart(makeMesh('flap_talisman_bezel', makeLatheProfile([
        [0, 0], [L.rBezel, 0], [L.rBezel * 1.06, 0.006 * S], [L.rBezel * 0.94, 0.013 * S], [0, 0.013 * S]
    ], 8), matBrass));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, medallionY, medallionZ);
    flapOffset.add(bezelMesh);

    const runePlate = makeMesh('flap_rune_plate', makeLatheProfile([
        [0, 0], [L.rBezel * 0.84, 0], [L.rBezel * 0.84, 0.006 * S], [0, 0.006 * S]
    ], 16), matLeatherDark);
    runePlate.rotation.x = Math.PI * 0.5;
    runePlate.position.set(0, medallionY, medallionZ + 0.009 * S);
    flapOffset.add(runePlate);

    mountSurfaceDecal('flap_rune_decal', runePlate, matRuneDecal, [L.rBezel * 1.50, L.rBezel * 1.50], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapOffset
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', flapOffset, [0, medallionY, medallionZ + 0.022 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = markNamedPart(makeMesh('talisman_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false));
    coreGem.scale.set(0.85, 1.15, 0.62);
    corePivot.add(coreGem);

    // 4. Asymmetric Narrative Cluster A: Side Alchemical Elixir Vial (+X side)
    if (hasSideVial) {
        const vialX = L.pouchW * 0.5 + L.rVial + 0.006 * S;
        const vialY = bodyCenterY - 0.010 * S;
        const vialZ = bodyCenterZ + 0.004 * S;

        for (const [bIdx, by] of [vialY + 0.022 * S, vialY - 0.022 * S].entries()) {
            const band = makeMesh(`vial_holster_band_${bIdx}`, makeTaperedTube([
                [L.pouchW * 0.44, by, vialZ - L.rVial * 0.7],
                [vialX, by, vialZ - L.rVial * 1.12],
                [vialX + L.rVial * 1.12, by, vialZ],
                [vialX, by, vialZ + L.rVial * 1.12],
                [L.pouchW * 0.44, by, vialZ + L.rVial * 0.7]
            ], [0.007 * S, 0.007 * S], 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matLeatherDark);
            packSwayPivot.add(band);
        }

        const vialTiltZ = (rand() - 0.5) * 0.08 - 0.04;
        const vialProfile = [
            [0, -0.048 * S], [L.rVial * 0.72, -0.048 * S], [L.rVial, -0.030 * S],
            [L.rVial, 0.018 * S], [L.rVial * 0.48, 0.038 * S], [L.rVial * 0.48, 0.056 * S],
            [L.rVial * 0.58, 0.062 * S], [0, 0.062 * S]
        ];
        const vialGlass = markNamedPart(makeMesh('vial_glass_body', makeLatheProfile(vialProfile, 16), matGlass));
        vialGlass.position.set(vialX, vialY, vialZ);
        vialGlass.rotation.z = vialTiltZ;
        packSwayPivot.add(vialGlass);

        const liquidProfile = [
            [0, -0.042 * S], [L.rVial * 0.62, -0.042 * S], [L.rVial * 0.84, -0.026 * S],
            [L.rVial * 0.84, 0.010 * S], [0, 0.010 * S]
        ];
        const vialLiquid = makeMesh('vial_liquid_core', makeLatheProfile(liquidProfile, 14), matCore, false);
        vialLiquid.position.copy(vialGlass.position);
        vialLiquid.rotation.copy(vialGlass.rotation);
        packSwayPivot.add(vialLiquid);

        const vialNeckRing = makeMesh('vial_neck_ring', makeLatheProfile([
            [0, 0.042 * S], [L.rVial * 0.62, 0.042 * S], [L.rVial * 0.62, 0.052 * S], [0, 0.052 * S]
        ], 12), matBrass);
        vialNeckRing.position.copy(vialGlass.position);
        vialNeckRing.rotation.copy(vialGlass.rotation);
        packSwayPivot.add(vialNeckRing);

        const vialCork = makeMesh('vial_cork_stopper', makeLatheProfile([
            [0, 0.054 * S], [L.rVial * 0.38, 0.054 * S], [L.rVial * 0.46, 0.078 * S], [0, 0.078 * S]
        ], 10), matParchment);
        vialCork.position.copy(vialGlass.position);
        vialCork.rotation.copy(vialGlass.rotation);
        packSwayPivot.add(vialCork);
    }

    // 5. Asymmetric Narrative Cluster B: Hanging Brass Talisman Charm & Tassel (-X side)
    if (hasTalismanCharm) {
        const ringX = -L.pouchW * 0.5 - 0.008 * S;
        const ringY = bodyCenterY + L.pouchH * 0.24;
        const ringZ = bodyCenterZ + 0.012 * S;

        const dRingAnchor = makeMesh('charm_ring_anchor', makeRoundedBox(0.022 * S, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBrass);
        dRingAnchor.position.set(ringX + 0.008 * S, ringY, ringZ);
        packSwayPivot.add(dRingAnchor);

        const charmPivot = markNamedPart(mountPivotAtLocal('charm_sway_pivot', packSwayPivot, [ringX - 0.006 * S, ringY - 0.006 * S, ringZ], {
            role: 'charm_pendulum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-10, 35] }, idleMotion: { swayAmpDeg: 6, swayHz: 0.9 }
        }));

        const charmCord = makeMesh('charm_cord', makeTaperedTube([
            [0, 0.004 * S, 0], [-0.004 * S, -0.026 * S, 0.003 * S], [-0.005 * S, -0.052 * S, 0.004 * S]
        ], [0.0045 * S, 0.004 * S, 0.0045 * S], 8, 6), matCloth);
        charmPivot.add(charmCord);

        const hexPts = [];
        const rCharm = 0.024 * S;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            hexPts.push([Math.cos(ang) * rCharm, Math.sin(ang) * rCharm]);
        }
        const charmFrame = markNamedPart(makeMesh('charm_talisman_frame', makeBeveledExtrude(hexPts, 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S }), matBrass));
        charmFrame.position.set(-0.005 * S, -0.068 * S, 0.004 * S);
        charmFrame.rotation.y = 0.35;
        charmPivot.add(charmFrame);

        const charmGem = makeMesh('charm_rune_bead', makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matCore, false);
        charmGem.position.set(-0.005 * S, -0.068 * S, 0.008 * S);
        charmPivot.add(charmGem);

        const tasselCap = makeMesh('charm_tassel_cap', makeLatheProfile([
            [0, -0.094 * S], [0.009 * S, -0.094 * S], [0.011 * S, -0.106 * S], [0, -0.106 * S]
        ], 10), matBrass);
        tasselCap.position.set(-0.005 * S, 0, 0.004 * S);
        charmPivot.add(tasselCap);

        const tasselSkirt = makeMesh('charm_tassel_skirt', makeLatheProfile([
            [0, -0.104 * S], [0.010 * S, -0.104 * S], [0.016 * S, -0.146 * S], [0, -0.150 * S]
        ], 12), matCloth);
        tasselSkirt.position.set(-0.005 * S, 0, 0.004 * S);
        charmPivot.add(tasselSkirt);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, bodyCenterY + 0.01 * S, bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addCollider({
        name: 'col_pouch_body', type: 'box', parentNode: packSwayPivot,
        center: [0, bodyCenterY, bodyCenterZ],
        halfExtents: [L.pouchW * 0.56, L.pouchH * 0.52, L.pouchD * 0.58],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_mount', type: 'box', parentNode: animGroup,
        center: [0, 0, -0.006 * S],
        halfExtents: [L.pouchW * 0.48, L.pouchH * 0.48, 0.022 * S],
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