// Asset: arm_pile_bunker | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forearm-mounted pneumatic pile bunker with recoiling spike, energy core, optional blast shield & rotary charge drum.
export const meta = {
    id: 'arm_pile_bunker',
    name: 'Arm Pile Bunker',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'pneumatic_impact', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'pile_bunker', 'gauntlet', 'mecha', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'tactical_olive', 'crimson_ace', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.32, max: 0.66, step: 0.06 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasRotaryDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Demolition', values: { colorway: 'hazard_yellow', accentColor: '', spikeLength: 0.48, hasBlastShield: true, hasRotaryDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Striker', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', spikeLength: 0.32, hasBlastShield: false, hasRotaryDrum: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Breacher', values: { colorway: 'crimson_ace', accentColor: '#FF9E2C', spikeLength: 0.66, hasBlastShield: true, hasRotaryDrum: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', spikeLength: 0.54, hasBlastShield: true, hasRotaryDrum: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Stripped', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', spikeLength: 0.42, hasBlastShield: false, hasRotaryDrum: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_mecha_trooper', 'tactical_riot_shield', 'pneumatic_power_fist', 'industrial_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'crimson_ace', 'stealth_carbon'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeLength = clamp(options.spikeLength, 0.32, 0.66, 0.48);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasRotaryDrum = options.hasRotaryDrum !== undefined ? Boolean(options.hasRotaryDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, spikeLength, hasBlastShield, hasRotaryDrum, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        hazard_yellow: { armor: '#E5A924', frame: '#343B44', steel: '#C2CDD8', brass: '#D4A24C', grip: '#292D33', pad: '#523B2B', glow: '#FF9E2C', stripe: '#22262C' },
        tactical_olive: { armor: '#4E6346', frame: '#32383D', steel: '#B8C4CE', brass: '#C99B49', grip: '#272B2E', pad: '#4B3A2C', glow: '#56E39F', stripe: '#D6B85A' },
        crimson_ace: { armor: '#C43844', frame: '#2E323A', steel: '#D0DAE4', brass: '#DFAD52', grip: '#25272C', pad: '#4A2C2A', glow: '#FF6B35', stripe: '#F4EFE6' },
        stealth_carbon: { armor: '#3A424E', frame: '#242930', steel: '#A8B6C4', brass: '#9E8B66', grip: '#1F2329', pad: '#333840', glow: '#00E5FF', stripe: '#667486' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.024 * S,
        gripLen: 0.155 * S,
        barrelY: 0.145 * S,
        coreW: 0.148 * S,
        coreH: 0.122 * S,
        coreLen: 0.54 * S,
        coreZ: 0.05 * S,
        breechZ: 0.24 * S,
        spikeLen: spikeLength * S,
        rSpike: 0.028 * S,
        rCyl: 0.032 * S,
        rDrum: 0.058 * S,
        rGauge: 0.026 * S,
        rRivet: 0.0085 * S,
        recoilStroke: 0.105 * S,
        muzzleZ: (0.24 + spikeLength + 0.025) * S
    });

    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle' });
    const matFrame = makeMat('mat_bunker_frame', 'secondary_trim', { color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal' });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_bunker_grip', 'secondary_trim', { color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip' });
    const matPad = makeMat('mat_bunker_pad', 'cloth_accent', { color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matCore = makeMat('mat_bunker_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_frame) matByName.mat_bunker_frame.color.set(p.frame);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_pad) matByName.mat_bunker_pad.color.set(p.pad);
        if (matByName.mat_bunker_core) {
            matByName.mat_bunker_core.color.set(g);
            setDayEmissive(matByName.mat_bunker_core, g, 0.35);
            setNightEmissive(matByName.mat_bunker_core, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'bunker_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.095 * S], [0.068 * S, -0.088 * S], [0.082 * S, -0.042 * S],
        [0.082 * S, 0.085 * S], [0.056 * S, 0.092 * S], [0.054 * S, -0.038 * S],
        [0.046 * S, -0.066 * S], [-0.022 * S, -0.070 * S]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const knuckleBow = markNamedPart(makeMesh('bunker_knuckle_guard', bowGeo, matFrame));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    const gripBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.048 * S, 0.145 * S, 0.010 * S, 2, 2.5));
    const gripBridge = makeMesh('bunker_grip_bridge', gripBridgeGeo, matFrame);
    gripBridge.position.set(0, 0.082 * S, 0.025 * S);
    animGroup.add(gripBridge);
    gripBridgeGeo.dispose();

    const offhandGripGeo = makeLatheProfile([
        [0, -0.055 * S], [0.022 * S, -0.055 * S], [0.024 * S, -0.042 * S],
        [0.019 * S, -0.030 * S], [0.021 * S, 0.035 * S], [0.025 * S, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const offhandGrip = markNamedPart(makeMesh('bunker_offhand_grip', offhandGripGeo, matGrip));
    offhandGrip.position.set(-0.088 * S, -0.012 * S, 0.110 * S);
    offhandGrip.rotation.z = 0.28;
    animGroup.add(offhandGrip);
    offhandGripGeo.dispose();
    makeStrutBetween('bunker_offhand_mount', [-0.055 * S, 0.082 * S, 0.110 * S], [-0.084 * S, 0.024 * S, 0.110 * S], [0.018 * S, 0.016 * S], matFrame, { embed: 0.018 * S, parent: animGroup });

    const vambraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.054 * S, 0.275 * S, 0.014 * S, 2, 2.5));
    const vambrace = markNamedPart(makeMesh('bunker_forearm_vambrace', vambraceGeo, matArmor));
    vambrace.position.set(0, 0.072 * S, -0.155 * S);
    animGroup.add(vambrace);
    vambraceGeo.dispose();

    const padGeo = makeRoundedBox(0.106 * S, 0.026 * S, 0.245 * S, 0.009 * S, 2, 2.3);
    const forearmPad = makeMesh('bunker_forearm_pad', padGeo, matPad);
    forearmPad.position.set(0, 0.044 * S, -0.155 * S);
    animGroup.add(forearmPad);
    padGeo.dispose();

    const cuffPts = [
        [-0.072 * S, 0.048 * S], [-0.078 * S, -0.012 * S], [-0.054 * S, -0.068 * S],
        [0.054 * S, -0.068 * S], [0.078 * S, -0.012 * S], [0.072 * S, 0.048 * S],
        [0.054 * S, 0.048 * S], [0.058 * S, -0.008 * S], [0.040 * S, -0.048 * S],
        [-0.040 * S, -0.048 * S], [-0.058 * S, -0.008 * S], [-0.054 * S, 0.048 * S]
    ];
    const cuffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cuffPts, 0.044 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const buckleGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    for (const [idx, cz] of [-0.095 * S, -0.228 * S].entries()) {
        const cuff = markNamedPart(makeMesh(`bunker_arm_cuff_${idx + 1}`, cuffGeo, matFrame));
        cuff.position.set(0, 0.016 * S, cz);
        animGroup.add(cuff);
        for (const sx of [-1, 1]) {
            const bkl = makeMesh(`bunker_cuff_buckle_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matBrass);
            bkl.position.set(sx * 0.074 * S, 0.004 * S, cz);
            animGroup.add(bkl);
        }
    }
    cuffGeo.dispose();
    buckleGeo.dispose();

    const rearExhaustGeo = makeRecessedPanel(0.106 * S, 0.082 * S, 0.036 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' });
    const rearExhaust = markNamedPart(makeMesh('bunker_rear_exhaust', rearExhaustGeo, matFrame));
    rearExhaust.position.set(0, L.barrelY - 0.012 * S, -0.228 * S);
    animGroup.add(rearExhaust);
    rearExhaustGeo.dispose();

    const coreBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreLen, 0.018 * S, 2, 2.55));
    const coreBody = markNamedPart(makeMesh('bunker_receiver_core', coreBodyGeo, matFrame));
    coreBody.position.set(0, L.barrelY, L.coreZ);
    animGroup.add(coreBody);
    coreBodyGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.215 * S, -0.038 * S], [0.275 * S, -0.044 * S], [0.305 * S, 0.012 * S],
        [0.245 * S, 0.068 * S], [-0.145 * S, 0.068 * S], [-0.225 * S, 0.022 * S]
    ], L.coreW + 0.022 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const armorCowl = markNamedPart(makeMesh('bunker_armor_cowl', cowlGeo, matArmor));
    armorCowl.position.set(0, L.barrelY + 0.010 * S, 0.025 * S);
    animGroup.add(armorCowl);
    cowlGeo.dispose();

    const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 0.72, 0.026 * S, 0.34 * S, 0.008 * S, 2, 2.45));
    const topDeck = markNamedPart(makeMesh('bunker_top_deck', topDeckGeo, matArmor));
    topDeck.position.set(0, L.barrelY + 0.086 * S, 0.075 * S);
    animGroup.add(topDeck);
    topDeckGeo.dispose();

    const finGeo = makeRoundedBox(L.coreW * 0.46, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const fin = makeMesh(`bunker_cooling_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.barrelY + 0.101 * S, -0.045 * S + i * 0.046 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const sideVentLGeo = makeRecessedPanel(0.026 * S, 0.064 * S, 0.195 * S, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' });
    const sideVentL = makeMesh('bunker_side_vent_l', sideVentLGeo, matFrame);
    sideVentL.position.set(L.coreW * 0.5 + 0.010 * S, L.barrelY + 0.012 * S, 0.055 * S);
    animGroup.add(sideVentL);
    sideVentLGeo.dispose();

    const sideVentRGeo = makeRecessedPanel(0.026 * S, 0.064 * S, 0.195 * S, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' });
    const sideVentR = makeMesh('bunker_side_vent_r', sideVentRGeo, matFrame);
    sideVentR.position.set(-(L.coreW * 0.5 + 0.010 * S), L.barrelY + 0.012 * S, 0.055 * S);
    animGroup.add(sideVentR);
    sideVentRGeo.dispose();

    const ventGlowGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.145 * S, 0.003 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const slit = makeMesh(`bunker_vent_glow_${sx > 0 ? 'l' : 'r'}`, ventGlowGeo, matCore, false);
        slit.position.set(sx * (L.coreW * 0.5 + 0.013 * S), L.barrelY + 0.012 * S, 0.055 * S);
        animGroup.add(slit);
    }
    ventGlowGeo.dispose();

    const deckDecalMat = makeCanvasDecal('mat_bunker_deck_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.armor;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 20, 52);
            ctx2d.lineTo(i - 40, 52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(16, 72, w - 32, h - 92);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(20, 76, w - 40, h - 100);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PB-09', w * 0.5, h * 0.52, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HIGH IMPULSE', w * 0.5, h * 0.78, w - 64);
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.14 });
    mountSurfaceDecal('bunker_top_stencil', topDeck, deckDecalMat, [0.088 * S, 0.088 * S], {
        face: '+y', offsetUV: [0, -0.105 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cylGeo = makeLatheProfile([
        [0, -0.185 * S], [L.rCyl * 0.85, -0.185 * S], [L.rCyl * 1.05, -0.170 * S],
        [L.rCyl * 1.05, -0.140 * S], [L.rCyl * 0.92, -0.132 * S], [L.rCyl * 0.92, 0.140 * S],
        [L.rCyl * 1.08, 0.148 * S], [L.rCyl * 1.08, 0.180 * S], [L.rCyl * 0.82, 0.192 * S], [0, 0.192 * S]
    ], 14);
    const cylCapGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCyl * 1.14, -0.018 * S], [L.rCyl * 1.14, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cyl = markNamedPart(makeMesh(`bunker_pneumatic_cyl_${tag}`, cylGeo, matSteel));
        cyl.position.set(sx * 0.098 * S, L.barrelY - 0.008 * S, 0.075 * S);
        cyl.rotation.x = Math.PI * 0.5;
        animGroup.add(cyl);

        for (const [ci, cz] of [-0.045 * S, 0.185 * S].entries()) {
            const band = makeMesh(`bunker_cyl_band_${tag}_${ci + 1}`, cylCapGeo, matBrass);
            band.position.set(sx * 0.098 * S, L.barrelY - 0.008 * S, cz);
            band.rotation.x = Math.PI * 0.5;
            animGroup.add(band);
        }

        const hoseGeo = makeTaperedTube([
            [sx * 0.098 * S, L.barrelY - 0.008 * S, -0.095 * S],
            [sx * 0.118 * S, L.barrelY + 0.022 * S, -0.155 * S],
            [sx * 0.068 * S, L.barrelY + 0.062 * S, -0.168 * S],
            [sx * 0.032 * S, L.barrelY + 0.068 * S, -0.148 * S]
        ], [0.010 * S, 0.011 * S, 0.011 * S, 0.010 * S], 14, 8);
        animGroup.add(makeMesh(`bunker_pressure_hose_${tag}`, hoseGeo, matGrip));
        hoseGeo.dispose();
    }
    cylGeo.dispose();
    cylCapGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGauge * 1.15, -0.012 * S], [L.rGauge * 1.15, 0.010 * S],
        [L.rGauge * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('bunker_pressure_gauge', gaugeBezelGeo, matBrass));
    gaugeBody.position.set(-0.048 * S, L.barrelY + 0.088 * S, -0.125 * S);
    animGroup.add(gaugeBody);
    gaugeBezelGeo.dispose();

    const gaugeFaceMat = makeCanvasDecal('mat_bunker_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#384654';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B4E';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('bunker_gauge_dial', gaugeBody, gaugeFaceMat, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const coreBayGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.105 * S, 0.010 * S, 2, 2.4);
    const coreBay = makeMesh('bunker_core_bay', coreBayGeo, matFrame);
    coreBay.position.set(0.018 * S, L.barrelY + 0.072 * S, -0.145 * S);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.018 * S, L.barrelY + 0.104 * S, -0.145 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    corePivot.add(makeMesh('bunker_capacitor_core', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    for (const sx of [-1, 1]) {
        const cageGeo = makeTaperedTube([
            [0.018 * S + sx * 0.036 * S, L.barrelY + 0.078 * S, -0.185 * S],
            [0.018 * S + sx * 0.042 * S, L.barrelY + 0.138 * S, -0.145 * S],
            [0.018 * S + sx * 0.036 * S, L.barrelY + 0.078 * S, -0.105 * S]
        ], 0.0075 * S, 10, 6);
        animGroup.add(makeMesh(`bunker_core_cage_${sx > 0 ? 'l' : 'r'}`, cageGeo, matBrass));
        cageGeo.dispose();
    }

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.032 * S], [0.068 * S, -0.032 * S], [0.076 * S, -0.012 * S],
        [0.076 * S, 0.026 * S], [0.062 * S, 0.044 * S], [0, 0.044 * S]
    ], 8)), 0.14);
    const muzzleCollar = markNamedPart(makeMesh('bunker_muzzle_collar', collarGeo, matFrame));
    muzzleCollar.position.set(0, L.barrelY, 0.325 * S);
    muzzleCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(muzzleCollar);
    collarGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.046 * S, 0.005 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const tooth = makeMesh(`bunker_impact_tooth_${i + 1}`, toothGeo, matBrass);
        tooth.position.set(Math.cos(ang) * 0.058 * S, L.barrelY + Math.sin(ang) * 0.058 * S, 0.358 * S);
        tooth.rotation.z = ang;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.breechZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const hammerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.088 * S, 0.086 * S, 0.012 * S, 2, 2.5));
    const hammerBlock = markNamedPart(makeMesh('bunker_impact_hammer', hammerGeo, matSteel));
    hammerBlock.position.set(0, 0, 0.025 * S);
    recoilPivot.add(hammerBlock);
    hammerGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.04 * S],
        [L.rSpike * 1.18, -0.04 * S],
        [L.rSpike * 1.18, 0.08 * S],
        [L.rSpike * 0.96, 0.10 * S],
        [L.rSpike * 0.96, L.spikeLen * 0.42],
        [L.rSpike * 1.06, L.spikeLen * 0.45],
        [L.rSpike * 0.86, L.spikeLen * 0.56],
        [L.rSpike * 0.80, L.spikeLen * 0.72],
        [L.rSpike * 0.08, L.spikeLen],
        [0, L.spikeLen]
    ], 8)), 0.18);
    const pileSpike = markNamedPart(makeMesh('bunker_pile_spike', spikeGeo, matSteel));
    pileSpike.rotation.x = Math.PI * 0.5;
    recoilPivot.add(pileSpike);
    spikeGeo.dispose();

    const grooveBandGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rSpike * 1.06, -0.014 * S], [L.rSpike * 1.06, 0.014 * S], [0, 0.014 * S]
    ], 8);
    for (const [gi, gz] of [0.14 * S, L.spikeLen * 0.36].entries()) {
        const band = makeMesh(`bunker_spike_collar_${gi + 1}`, grooveBandGeo, matBrass);
        band.position.set(0, 0, gz);
        band.rotation.x = Math.PI * 0.5;
        recoilPivot.add(band);
    }
    grooveBandGeo.dispose();

    if (hasBlastShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.175 * S, -0.095 * S], [0.165 * S, -0.115 * S], [0.225 * S, -0.025 * S],
            [0.195 * S, 0.112 * S], [-0.145 * S, 0.105 * S], [-0.205 * S, 0.022 * S]
        ], 0.032 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
        const blastShield = markNamedPart(makeMesh('bunker_blast_shield', shieldGeo, matArmor));
        blastShield.position.set(0.148 * S, L.barrelY - 0.010 * S, 0.085 * S);
        animGroup.add(blastShield);
        shieldGeo.dispose();

        const shieldTrimGeo = makeRoundedBox(0.014 * S, 0.165 * S, 0.036 * S, 0.004 * S, 2, 2.4);
        for (const [ri, rz] of [-0.045 * S, 0.175 * S].entries()) {
            const rib = makeMesh(`bunker_shield_rib_${ri + 1}`, shieldTrimGeo, matFrame);
            rib.position.set(0.166 * S, L.barrelY - 0.010 * S, rz);
            animGroup.add(rib);
        }
        shieldTrimGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const ry of [-0.068 * S, 0.064 * S]) {
            for (const rz of [-0.045 * S, 0.175 * S]) {
                const riv = makeMesh(`bunker_shield_rivet_${ry > 0 ? 't' : 'b'}_${rz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(0.174 * S, L.barrelY - 0.010 * S + ry, rz);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        makeStrutBetween('bunker_shield_arm_f', [0.072 * S, L.barrelY - 0.010 * S, 0.185 * S], [0.146 * S, L.barrelY - 0.010 * S, 0.185 * S], 0.018 * S, matFrame, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween('bunker_shield_arm_r', [0.072 * S, L.barrelY - 0.010 * S, -0.025 * S], [0.146 * S, L.barrelY - 0.010 * S, -0.025 * S], 0.018 * S, matFrame, { embed: 0.018 * S, parent: animGroup });

        const emblemMat = makeCanvasDecal('mat_bunker_shield_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.armor;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.frame;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.14, h * 0.22);
            ctx2d.lineTo(w * 0.62, h * 0.22);
            ctx2d.lineTo(w * 0.88, h * 0.50);
            ctx2d.lineTo(w * 0.62, h * 0.78);
            ctx2d.lineTo(w * 0.14, h * 0.78);
            ctx2d.lineTo(w * 0.36, h * 0.50);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.42, h * 0.34);
            ctx2d.lineTo(w * 0.58, h * 0.34);
            ctx2d.lineTo(w * 0.74, h * 0.50);
            ctx2d.lineTo(w * 0.58, h * 0.66);
            ctx2d.lineTo(w * 0.42, h * 0.66);
            ctx2d.lineTo(w * 0.54, h * 0.50);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.38, metalness: 0.18 });
        mountSurfaceDecal('bunker_shield_emblem', blastShield, emblemMat, [0.125 * S, 0.125 * S], {
            face: '+x', offsetUV: [-0.015 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    if (hasRotaryDrum) {
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.135 * S, 0.009 * S, 2, 2.4));
        const drumYoke = makeMesh('bunker_drum_yoke', yokeGeo, matFrame);
        drumYoke.position.set(-0.088 * S, L.barrelY - 0.072 * S, 0.085 * S);
        animGroup.add(drumYoke);
        yokeGeo.dispose();

        const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [-0.118 * S, L.barrelY - 0.078 * S, 0.085 * S], {
            role: 'barrel_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.056 * S], [L.rDrum * 0.92, -0.056 * S], [L.rDrum, -0.046 * S],
            [L.rDrum, 0.046 * S], [L.rDrum * 0.92, 0.056 * S], [0, 0.056 * S]
        ], 12), 0.12);
        const drumMesh = markNamedPart(makeMesh('bunker_charge_drum', drumGeo, matFrame));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumPivot.add(drumMesh);
        drumGeo.dispose();

        const shellGeo = makeLatheProfile([
            [0, -0.058 * S], [0.013 * S, -0.058 * S], [0.014 * S, 0.056 * S], [0.010 * S, 0.064 * S], [0, 0.064 * S]
        ], 8);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const shell = makeMesh(`bunker_charge_shell_${i + 1}`, shellGeo, matBrass);
            shell.position.set(Math.cos(ang) * (L.rDrum * 0.62), Math.sin(ang) * (L.rDrum * 0.62), 0);
            shell.rotation.x = Math.PI * 0.5;
            drumPivot.add(shell);
        }
        shellGeo.dispose();
    } else {
        const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.185 * S, 0.008 * S, 2, 2.5));
        const capRail = markNamedPart(makeMesh('bunker_side_cap_rail', capRailGeo, matFrame));
        capRail.position.set(-0.092 * S, L.barrelY - 0.062 * S, 0.075 * S);
        animGroup.add(capRail);
        capRailGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [-0.088 * S, -0.012 * S, 0.110 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.barrelY + 0.104 * S, 0.065 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([coreBody, armorCowl, vambrace], { name: 'col_bunker_housing', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(pileSpike, { name: 'col_bunker_spike', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}