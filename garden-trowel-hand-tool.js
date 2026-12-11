// Asset: garden_trowel_hand_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'garden_trowel_hand_tool',
    name: 'Garden Trowel Hand Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'equippable_tool', 'digging_scoop', 'energy_core'],
    sceneTags: ['tool', 'garden', 'trowel', 'farming', 'botanical', 'hand_tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'heritage_brass', options: ['heritage_brass', 'forged_iron', 'botanical_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.32, step: 0.02 },
        scoopWidth: { type: 'number', group: 'proportion', default: 0.115, min: 0.085, max: 0.145, step: 0.015 },
        toolStyle: { type: 'select', group: 'structure', default: 'botanical_deluxe', options: ['classic', 'serrated_transplanter', 'botanical_deluxe'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Garden Trowel', values: { finish: 'heritage_brass', accentColor: '', bladeLength: 0.26, scoopWidth: 0.115, toolStyle: 'botanical_deluxe', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Seedling Transplanter', values: { finish: 'botanical_mint', accentColor: '', bladeLength: 0.20, scoopWidth: 0.085, toolStyle: 'classic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Soil Spade', values: { finish: 'forged_iron', accentColor: '', bladeLength: 0.32, scoopWidth: 0.145, toolStyle: 'botanical_deluxe', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Dew Trowel', values: { finish: 'botanical_mint', accentColor: '#00E5FF', bladeLength: 0.26, scoopWidth: 0.115, toolStyle: 'serrated_transplanter', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hori-Hori Root Cutter', values: { finish: 'forged_iron', accentColor: '#FF9E2C', bladeLength: 0.30, scoopWidth: 0.100, toolStyle: 'serrated_transplanter', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pruning_shears_tool', 'copper_watering_can', 'terracotta_planter_pot', 'wooden_garden_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['heritage_brass', 'forged_iron', 'botanical_mint'], 'heritage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.20, 0.32, 0.26);
    const scoopWidth = clamp(options.scoopWidth, 0.085, 0.145, 0.115);
    const toolStyle = pick(options.toolStyle, ['classic', 'serrated_transplanter', 'botanical_deluxe'], 'botanical_deluxe');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, scoopWidth, toolStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: toolStyle === 'botanical_deluxe' ? 'rare' : 'common' });

    const PALETTES = {
        heritage_brass: { blade: '#C6D2DE', hardware: '#D4A24C', tang: '#3B424C', wood: '#9C6B3F', grip: '#5A3A22', glow: '#FF9E2C' },
        forged_iron: { blade: '#8E99A6', hardware: '#6C7582', tang: '#2E333B', wood: '#6E4726', grip: '#3A2A20', glow: '#FF9E2C' },
        botanical_mint: { blade: '#D4E0E8', hardware: '#56A846', tang: '#364A42', wood: '#B68452', grip: '#3B6E4C', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.heritage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSerrations = toolStyle === 'serrated_transplanter' || toolStyle === 'botanical_deluxe';
    const hasLanyard = toolStyle === 'botanical_deluxe';

    const L = strictLayout({
        S,
        handleBotY: -0.105 * S,
        handleTopY: 0.105 * S,
        rHandleMid: 0.029 * S,
        rHandleNeck: 0.022 * S,
        rFerrule: 0.031 * S,
        ferruleBotY: 0.086 * S,
        ferruleTopY: 0.146 * S,
        tangStartY: 0.132 * S,
        tangEndY: 0.232 * S,
        tangOffsetZ: -0.026 * S,
        scoopStartY: 0.205 * S,
        bladeLen: bladeLength * S,
        scoopW: scoopWidth * S,
        scoopDepth: scoopWidth * 0.22 * S,
        scoopThick: 0.0085 * S,
        scoopBaseZ: -0.014 * S,
        scoopTipZ: 0.008 * S,
        hasSerrations: hasSerrations ? 1 : 0,
        hasLanyard: hasLanyard ? 1 : 0
    });

    const matBlade = makeMat('mat_trowel_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matHardware = makeMat('mat_trowel_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matTang = makeMat('mat_trowel_tang', 'metal_hardware', { color: pal.tang, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_trowel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_trowel_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matGem = makeMat('mat_trowel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.heritage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trowel_blade) matByName.mat_trowel_blade.color.set(p.blade);
        if (matByName.mat_trowel_hardware) matByName.mat_trowel_hardware.color.set(p.hardware);
        if (matByName.mat_trowel_tang) matByName.mat_trowel_tang.color.set(p.tang);
        if (matByName.mat_trowel_wood) matByName.mat_trowel_wood.color.set(p.wood);
        if (matByName.mat_trowel_grip) matByName.mat_trowel_grip.color.set(p.grip);
        if (matByName.mat_trowel_gem) {
            matByName.mat_trowel_gem.color.set(g);
            setDayEmissive(matByName.mat_trowel_gem, g, 0.28);
            setNightEmissive(matByName.mat_trowel_gem, g, 1.45);
        }
    });

    const evalHandleRadius = (y) => {
        const t = (y - L.handleBotY) / (L.handleTopY - L.handleBotY);
        const swell = Math.sin(t * Math.PI) * 0.008 * S;
        const pinch = Math.exp(-Math.pow((t - 0.82) / 0.16, 2)) * -0.004 * S;
        return 0.0225 * S + swell + pinch;
    };

    // 1. Ergonomic turned hardwood handle + spiral leather comfort wrap
    const handleProfile = [
        [0, L.handleBotY],
        [0.018 * S, L.handleBotY],
        [0.026 * S, L.handleBotY + 0.016 * S],
        [0.028 * S, -0.062 * S],
        [L.rHandleMid + 0.0015 * S, -0.015 * S],
        [0.0285 * S, 0.032 * S],
        [L.rHandleNeck, 0.072 * S],
        [0.025 * S, L.handleTopY],
        [0, L.handleTopY]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 20, [1.0, 1.0, 1.06], 40);
    const handleMesh = markNamedPart(makeMesh('handle_wood_body', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface((y) => evalHandleRadius(y) * 1.03, -0.066 * S, 0.048 * S, {
        turns: 5.5, samples: 64, thickness: 0.0042 * S, width: 0.016 * S, embed: 0.0012 * S, profile: 'strap'
    });
    const gripWrapMesh = markNamedPart(makeMesh('handle_grip_wrap', gripWrapGeo, matGrip));
    animGroup.add(gripWrapMesh);
    gripWrapGeo.dispose();

    const gripBandTopGeo = makeLatheProfile([
        [0, 0.046 * S], [0.0265 * S, 0.046 * S], [0.0295 * S, 0.051 * S],
        [0.0295 * S, 0.058 * S], [0.0255 * S, 0.062 * S], [0, 0.062 * S]
    ], 18, [1.0, 1.0, 1.05], 32);
    animGroup.add(makeMesh('handle_grip_band_top', gripBandTopGeo, matHardware));
    gripBandTopGeo.dispose();

    const gripBandBotGeo = makeLatheProfile([
        [0, -0.078 * S], [0.0275 * S, -0.078 * S], [0.0305 * S, -0.073 * S],
        [0.0305 * S, -0.066 * S], [0.0285 * S, -0.062 * S], [0, -0.062 * S]
    ], 18, [1.0, 1.0, 1.05], 32);
    animGroup.add(makeMesh('handle_grip_band_bot', gripBandBotGeo, matHardware));
    gripBandBotGeo.dispose();

    const pommelCapGeo = makeLatheProfile([
        [0, L.handleBotY - 0.014 * S],
        [0.014 * S, L.handleBotY - 0.012 * S],
        [0.026 * S, L.handleBotY - 0.004 * S],
        [0.0285 * S, L.handleBotY + 0.010 * S],
        [0.0265 * S, L.handleBotY + 0.018 * S],
        [0, L.handleBotY + 0.018 * S]
    ], 18, [1.0, 1.0, 1.05], 36);
    const pommelCap = markNamedPart(makeMesh('handle_pommel_cap', pommelCapGeo, matHardware));
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
    const pommelRivet = makeMesh('handle_pommel_rivet', rivetGeo, matTang);
    pommelRivet.position.set(0, L.handleBotY - 0.013 * S, 0);
    animGroup.add(pommelRivet);

    // Asymmetric side maker badge (+X) and twin tang pins (-X)
    const makerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.036 * S, 0.018 * S, 0.003 * S, 2, 2.5));
    const makerPlate = makeMesh('handle_maker_plate', makerPlateGeo, matHardware);
    makerPlate.position.set(0.027 * S, 0.002 * S, 0);
    animGroup.add(makerPlate);
    makerPlateGeo.dispose();

    for (const [idx, py] of [-0.016 * S, 0.018 * S].entries()) {
        const pin = makeMesh(`handle_pin_${idx + 1}`, rivetGeo, matHardware);
        pin.position.set(-0.028 * S, py, 0);
        animGroup.add(pin);
    }

    // 2. Stepped brass ferrule collar, ergonomic thumb pad & core_pivot dewdrop gem
    const ferruleGeo = makeLatheProfile([
        [0, L.ferruleBotY],
        [0.027 * S, L.ferruleBotY],
        [L.rFerrule, L.ferruleBotY + 0.008 * S],
        [L.rFerrule + 0.0025 * S, L.ferruleBotY + 0.022 * S],
        [0.029 * S, L.ferruleBotY + 0.034 * S],
        [0.024 * S, L.ferruleTopY - 0.006 * S],
        [0.019 * S, L.ferruleTopY],
        [0, L.ferruleTopY]
    ], 20, [1.0, 1.0, 1.06], 34);
    const ferruleMesh = markNamedPart(makeMesh('ferrule_collar_main', ferruleGeo, matHardware));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const thumbPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, 0.014 * S, 0.005 * S, 2, 2.5));
    const thumbPad = markNamedPart(makeMesh('ferrule_thumb_pad', thumbPadGeo, matGrip));
    thumbPad.position.set(0, L.ferruleBotY + 0.028 * S, 0.028 * S);
    thumbPad.rotation.x = -0.18;
    animGroup.add(thumbPad);
    thumbPadGeo.dispose();

    for (const sx of [-1, 1]) {
        const fRiv = makeMesh(`ferrule_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTang);
        fRiv.position.set(sx * (L.rFerrule + 0.001 * S), L.ferruleBotY + 0.022 * S, 0);
        animGroup.add(fRiv);
    }

    const bezelGeo = makeLatheProfile([
        [0, -0.004 * S], [0.013 * S, -0.004 * S], [0.0145 * S, 0.002 * S],
        [0.0115 * S, 0.005 * S], [0, 0.005 * S]
    ], 14, [1, 1, 1], 30);
    const coreBezel = makeMesh('core_bezel_ring', bezelGeo, matTang);
    coreBezel.position.set(0, L.ferruleBotY + 0.024 * S, -0.030 * S);
    coreBezel.rotation.x = -Math.PI * 0.5;
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleBotY + 0.024 * S, -0.034 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
    corePivot.add(makeMesh('core_dew_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 3. Forged cranked swan-neck tang + reinforcement gusset + back weld plate
    const tangPts = [
        [0, L.tangStartY, 0],
        [0, L.tangStartY + 0.034 * S, -0.005 * S],
        [0, L.tangStartY + 0.068 * S, L.tangOffsetZ * 0.82],
        [0, L.tangEndY, L.tangOffsetZ]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeTaperedTube(tangPts, [0.0135 * S, 0.0115 * S, 0.011 * S, 0.014 * S], 14, 10, {
        profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1]
    }), 0.12);
    const tangMesh = markNamedPart(makeMesh('tang_swan_neck', tangGeo, matTang));
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.004 * S, 0], [-0.024 * S, 0.038 * S], [-0.024 * S, 0.072 * S], [0.006 * S, 0.056 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    const gussetMesh = makeMesh('tang_gusset_brace', gussetGeo, matTang);
    gussetMesh.position.set(0, L.tangStartY + 0.018 * S, 0);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.064 * S, 0.012 * S, 0.0035 * S, 2, 2.5));
    const mountPlate = markNamedPart(makeMesh('tang_mount_plate', mountPlateGeo, matTang));
    mountPlate.position.set(0, L.scoopStartY + 0.042 * S, L.scoopBaseZ - L.scoopDepth - 0.003 * S);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const plateRivetCoords = [
        [0, L.scoopStartY + 0.060 * S],
        [-0.013 * S, L.scoopStartY + 0.028 * S],
        [0.013 * S, L.scoopStartY + 0.028 * S]
    ];
    for (const [idx, [rx, ry]] of plateRivetCoords.entries()) {
        const tRiv = makeMesh(`tang_rivet_${idx === 0 ? 'top' : idx === 1 ? 'r' : 'l'}`, rivetGeo, matHardware);
        tRiv.position.set(rx, ry, L.scoopBaseZ - L.scoopDepth - 0.009 * S);
        animGroup.add(tRiv);
    }

    // 4. Curved concave forged steel digging scoop (makeLoftSurface) + spine + shoulder guards
    const makeScoopCrossSection = (halfW, depth, thick) => {
        const uVals = [-1, -0.72, -0.44, -0.16, 0.16, 0.44, 0.72, 1];
        const pts = [];
        for (const u of uVals) {
            pts.push([u * halfW, depth * (u * u - 1) - thick * 0.5]);
        }
        const innerW = Math.max(halfW - thick * 0.35, halfW * 0.65);
        for (let i = uVals.length - 1; i >= 0; i--) {
            const u = uVals[i];
            pts.push([u * innerW, depth * (u * u - 1) + thick * 0.5]);
        }
        return pts;
    };

    const scoopPath = [
        [0, 0, L.scoopBaseZ],
        [0, L.bladeLen * 0.28, L.scoopBaseZ - 0.004 * S],
        [0, L.bladeLen * 0.68, L.scoopBaseZ + 0.001 * S],
        [0, L.bladeLen, L.scoopTipZ]
    ];
    const halfW = L.scoopW * 0.5;
    const scoopStations = [
        { t: 0.00, profile: makeScoopCrossSection(halfW * 0.42, L.scoopDepth * 0.52, L.scoopThick * 1.10) },
        { t: 0.14, profile: makeScoopCrossSection(halfW * 0.96, L.scoopDepth * 0.94, L.scoopThick * 1.04) },
        { t: 0.38, profile: makeScoopCrossSection(halfW * 1.00, L.scoopDepth * 1.00, L.scoopThick * 0.96) },
        { t: 0.68, profile: makeScoopCrossSection(halfW * 0.82, L.scoopDepth * 0.82, L.scoopThick * 0.82) },
        { t: 0.88, profile: makeScoopCrossSection(halfW * 0.46, L.scoopDepth * 0.46, L.scoopThick * 0.66) },
        { t: 1.00, profile: makeScoopCrossSection(halfW * 0.11, L.scoopDepth * 0.12, L.scoopThick * 0.52) }
    ];
    const scoopGeo = bakeConvexEdgeHighlight(makeLoftSurface(scoopPath, scoopStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.15);
    const scoopMesh = markNamedPart(makeMesh('scoop_blade_main', scoopGeo, matBlade));
    scoopMesh.position.set(0, L.scoopStartY, 0);
    animGroup.add(scoopMesh);
    scoopGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, L.scoopStartY + 0.015 * S, L.scoopBaseZ - L.scoopDepth * 0.96 - 0.004 * S],
        [0, L.scoopStartY + L.bladeLen * 0.36, L.scoopBaseZ - L.scoopDepth - 0.006 * S],
        [0, L.scoopStartY + L.bladeLen * 0.72, L.scoopBaseZ - L.scoopDepth * 0.68 - 0.002 * S]
    ], [0.010 * S, 0.0085 * S, 0.0035 * S], 12, 8, {
        profile: 'd_trim', aspect: 0.8, normalHint: [0, 0, -1]
    }), 0.12);
    animGroup.add(makeMesh('scoop_back_spine', spineGeo, matTang));
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const shGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [sx * 0.028 * S, 0.004 * S], [sx * 0.036 * S, 0.024 * S],
            [sx * 0.016 * S, 0.032 * S], [0, 0.022 * S]
        ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
        const shMesh = makeMesh(`scoop_shoulder_${sx > 0 ? 'l' : 'r'}`, shGeo, matHardware);
        shMesh.position.set(sx * (halfW * 0.32), L.scoopStartY + 0.006 * S, L.scoopBaseZ - 0.008 * S);
        animGroup.add(shMesh);
        shGeo.dispose();
    }

    // 5. Stamped depth-gauge ruler decal inside the concave +Z scoop face
    const rulerMat = makeCanvasDecal('mat_trowel_ruler', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B323C';
        ctx2d.fillStyle = '#2B323C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.stroke();
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        const marks = ['10', '8', '6', '4', '2'];
        for (let i = 0; i < marks.length; i++) {
            const py = h * (0.16 + i * 0.165);
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, py);
            ctx2d.lineTo(w * 0.56, py);
            ctx2d.stroke();
            ctx2d.fillText(`${marks[i]}cm`, w * 0.60, py, w * 0.36);
        }
        ctx2d.fillStyle = pal.hardware;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.93, 18, 10, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 512, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('scoop_depth_ruler_decal', scoopMesh, rulerMat, [L.scoopW * 0.44, L.bladeLen * 0.54], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, -0.012 * S], parent: animGroup
    });

    // 6. Optional serrated root-cutter edge (+X) & weed-notch hook (-X)
    if (hasSerrations) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.008 * S, -0.008 * S], [0.010 * S, 0.002 * S], [-0.008 * S, 0.010 * S]
        ], 0.007 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 2 }), 0.14);
        const toothTs = [0.22, 0.34, 0.46, 0.58, 0.70];
        for (const [idx, u] of toothTs.entries()) {
            const wFactor = u < 0.38 ? 0.98 : (1.0 - (u - 0.38) * 0.58);
            const tx = halfW * wFactor - 0.002 * S;
            const ty = L.scoopStartY + L.bladeLen * u;
            const tz = L.scoopBaseZ + (u > 0.5 ? (u - 0.5) * 0.012 * S : -0.002 * S);
            const tooth = makeMesh(`scoop_serration_${idx + 1}`, toothGeo, matBlade);
            tooth.position.set(tx, ty, tz);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const notchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.008 * S, -0.012 * S], [-0.016 * S, -0.004 * S], [-0.006 * S, 0.004 * S],
            [-0.016 * S, 0.014 * S], [0.008 * S, 0.018 * S]
        ], 0.008 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.0018 * S, bevelSegments: 2 }), 0.12);
        const weedNotch = makeMesh('scoop_weed_notch', notchGeo, matTang);
        weedNotch.position.set(-halfW * 0.94, L.scoopStartY + L.bladeLen * 0.24, L.scoopBaseZ - 0.003 * S);
        animGroup.add(weedNotch);
        notchGeo.dispose();
    }

    // 7. Optional forged pommel eyelet & skinned leather hanging lanyard
    if (hasLanyard) {
        const eyeGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 6, 12);
        const eyelet = makeMesh('pommel_lanyard_eyelet', eyeGeo, matHardware);
        eyelet.position.set(0, L.handleBotY - 0.018 * S, 0);
        animGroup.add(eyelet);
        eyeGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.010 * S, 0.0025 * S, 2, 2.5));
        const clasp = makeMesh('pommel_lanyard_clasp', claspGeo, matHardware);
        clasp.position.set(0, L.handleBotY - 0.032 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.handleBotY - 0.030 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('pommel_lanyard_strap', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -0.006 * S],
            [0.004 * S, -0.112 * S, -0.010 * S]
        ], [0.0075 * S, 0.0095 * S, 0.0065 * S], matGrip, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.32
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.scoopStartY + L.bladeLen, L.scoopTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_trowel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}