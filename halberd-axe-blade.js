// Asset: halberd_axe_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed imperial halberd polearm with curved bearded axe blade (+Z), diamond thrusting pike (+Y), rear armor-piercing fluke (-Z), core_pivot crystal, and skinned war tassel.

export const meta = {
    id: 'halberd_axe_blade',
    name: 'Royal Halberd Axe Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'halberd', 'axe', 'polearm', 'paladin', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.22, min: 0.98, max: 1.46, step: 0.08 },
        bladeSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasWarTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Halberd', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.22, bladeSize: 1.0, hasWarTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Guard Poleaxe', values: { rarity: 'rare', accentColor: '', shaftLength: 0.98, bladeSize: 0.85, hasWarTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Glaive', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.46, bladeSize: 1.20, hasWarTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Runeblade', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.26, bladeSize: 1.05, hasWarTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cleaver Halberd', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.10, bladeSize: 1.18, hasWarTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'imperial_knight_paladin', 'iron_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeDiamondBlade,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.98, 1.46, 1.22);
    const bladeSize = clamp(options.bladeSize, 0.82, 1.22, 1.0);
    const hasWarTassel = options.hasWarTassel !== undefined ? Boolean(options.hasWarTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSize, hasWarTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', brass: '#9AA4B2', iron: '#353C46', wood: '#7C5331', leather: '#4B3322', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', brass: '#6D5B8E', iron: '#2A2E3A', wood: '#5E3D28', leather: '#3B283A', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', brass: '#D4A24C', iron: '#323842', wood: '#8A5A32', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = bladeSize * S;
    const haftBotY = -0.58 * shaftLength * S;
    const haftTopY = 0.42 * shaftLength * S;
    const headBaseY = haftTopY - 0.03 * S;
    const headH = 0.24 * B;
    const headTopY = headBaseY + headH;
    const headMidY = headBaseY + headH * 0.5;
    const pikeLen = 0.34 * B;

    const L = strictLayout({
        S,
        B,
        haftBotY,
        haftTopY,
        offhandY: -0.30 * shaftLength * S,
        rShaft: 0.022 * S,
        rGrip: 0.028 * S,
        rCollar: 0.034 * S,
        rRivet: 0.0085 * S,
        rGem: 0.036 * S,
        headBaseY,
        headH,
        headTopY,
        headMidY,
        socketThickX: 0.076 * S,
        socketDepthZ: 0.086 * S,
        bladeThickX: 0.030 * S,
        cheekThickX: 0.046 * S,
        trimThickX: 0.060 * S,
        pikeLen,
        pikeTipY: headTopY - 0.015 * S + pikeLen,
        coreZ: 0.095 * B
    });

    const matBlade = makeMat('mat_hlb_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_hlb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_hlb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_hlb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matLeather = makeMat('mat_hlb_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_hlb_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_hlb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hlb_blade) matByName.mat_hlb_blade.color.set(p.blade);
        if (matByName.mat_hlb_brass) matByName.mat_hlb_brass.color.set(p.brass);
        if (matByName.mat_hlb_iron) matByName.mat_hlb_iron.color.set(p.iron);
        if (matByName.mat_hlb_wood) matByName.mat_hlb_wood.color.set(p.wood);
        if (matByName.mat_hlb_leather) matByName.mat_hlb_leather.color.set(p.leather);
        if (matByName.mat_hlb_tassel) matByName.mat_hlb_tassel.color.set(p.tassel);
        if (matByName.mat_hlb_gem) {
            matByName.mat_hlb_gem.color.set(g);
            setDayEmissive(matByName.mat_hlb_gem, g, 0.35);
            setNightEmissive(matByName.mat_hlb_gem, g, 1.50);
        }
    });

    // 1. Sculpted Hardwood Haft & Counterweight Butt-Cap
    const haftGeo = makeLatheProfile([
        [0, L.haftBotY],
        [L.rShaft * 0.92, L.haftBotY],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 1.0, 0],
        [L.rShaft * 1.08, L.haftTopY],
        [0, L.haftTopY]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('halberd_haft_main', haftGeo, matWood)));
    haftGeo.dispose();

    const buttFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.haftBotY - 0.045 * S],
        [L.rCollar * 0.85, L.haftBotY - 0.042 * S],
        [L.rCollar * 1.18, L.haftBotY - 0.015 * S],
        [L.rCollar * 1.06, L.haftBotY + 0.045 * S],
        [L.rShaft * 0.96, L.haftBotY + 0.055 * S],
        [0, L.haftBotY + 0.055 * S]
    ], 10), 0.12);
    animGroup.add(markNamedPart(makeMesh('halberd_butt_ferrule', buttFerruleGeo, matBrass)));
    buttFerruleGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.haftBotY - 0.145 * S],
        [L.rCollar * 0.72, L.haftBotY - 0.036 * S],
        [0, L.haftBotY - 0.036 * S]
    ], 6)), 0.15);
    animGroup.add(markNamedPart(makeMesh('halberd_butt_spike', buttSpikeGeo, matIron)));
    buttSpikeGeo.dispose();

    // 2. Primary ([0,0,0]) & Offhand Wrapped Leather Grips + Brass Ferrules
    const buildGripWrap = (tag, centerY, halfLen) => {
        const coreGeo = makeLatheProfile([
            [0, centerY - halfLen],
            [L.rGrip * 0.96, centerY - halfLen],
            [L.rGrip * 1.06, centerY],
            [L.rGrip * 0.96, centerY + halfLen],
            [0, centerY + halfLen]
        ], 12);
        animGroup.add(markNamedPart(makeMesh(`halberd_grip_${tag}_core`, coreGeo, matLeather)));
        coreGeo.dispose();

        const wrapGeo = wrapRibbonOnSurface(
            (y, t) => L.rGrip * (0.98 + 0.07 * Math.sin(t * Math.PI)),
            centerY - halfLen + 0.008 * S,
            centerY + halfLen - 0.008 * S,
            { turns: 5.5, samples: 44, thickness: 0.006 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap' }
        );
        animGroup.add(makeMesh(`halberd_grip_${tag}_wrap`, wrapGeo, matLeather));
        wrapGeo.dispose();

        for (const [idx, sy] of [-1, 1].entries()) {
            const cy = centerY + sy * (halfLen + 0.008 * S);
            const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, cy - 0.014 * S],
                [L.rCollar * 0.96, cy - 0.012 * S],
                [L.rCollar * 1.08, cy],
                [L.rCollar * 0.96, cy + 0.012 * S],
                [0, cy + 0.014 * S]
            ], 12), 0.12);
            animGroup.add(makeMesh(`halberd_grip_${tag}_collar_${idx === 0 ? 'bot' : 'top'}`, colGeo, matBrass));
            colGeo.dispose();
        }
    };
    buildGripWrap('primary', 0, 0.105 * S);
    buildGripWrap('offhand', L.offhandY, 0.095 * S);

    // 3. Riveted Steel Langets Along Upper Shaft
    const langetLen = 0.24 * S;
    const langetCenterY = L.headBaseY - langetLen * 0.48;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.024 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`halberd_langet_${tag}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft + 0.004 * S), langetCenterY, 0);
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const riv = makeMesh(`halberd_langet_rivet_${tag}_${i}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft + 0.011 * S), langetCenterY - langetLen * 0.34 + i * (langetLen * 0.34), 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 4. Chunky Head Socket Housing & Flanged Collars
    const socketGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.socketThickX, L.headH, L.socketDepthZ, 0.014 * S, 2, 2.45),
        0.13
    );
    const socketMesh = markNamedPart(makeMesh('halberd_socket_housing', socketGeo, matIron));
    socketMesh.position.set(0, L.headMidY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [idx, cy] of [L.headBaseY - 0.008 * S, L.headTopY + 0.008 * S].entries()) {
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, cy - 0.022 * S],
            [L.rCollar * 1.18, cy - 0.018 * S],
            [L.rCollar * 1.48, cy],
            [L.rCollar * 1.18, cy + 0.018 * S],
            [0, cy + 0.022 * S]
        ], 10), 0.13);
        animGroup.add(makeMesh(`halberd_socket_collar_${idx === 0 ? 'bot' : 'top'}`, cGeo, matBrass));
        cGeo.dispose();
    }

    // 5. Hero Curved Bearded Halberd Axe Blade (+Z Cutting Edge)
    const axeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * B, -0.075 * B],
        [0.14 * B, -0.105 * B],
        [0.24 * B, -0.185 * B],
        [0.32 * B, -0.135 * B],
        [0.365 * B, -0.020 * B],
        [0.355 * B, 0.085 * B],
        [0.295 * B, 0.185 * B],
        [0.20 * B, 0.145 * B],
        [0.12 * B, 0.095 * B],
        [0.01 * B, 0.082 * B]
    ], L.bladeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * B, bevelSegments: 2 }), 0.16);
    const axeBladeMesh = markNamedPart(makeMesh('halberd_axe_blade_main', axeBladeGeo, matBlade));
    axeBladeMesh.position.set(0, L.headMidY, 0);
    animGroup.add(axeBladeMesh);
    axeBladeGeo.dispose();

    // Inner Dark-Iron Reinforcing Cheek Core (+8mm step per side over blade_main)
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.005 * B, -0.068 * B],
        [0.145 * B, -0.088 * B],
        [0.215 * B, -0.050 * B],
        [0.230 * B, 0.015 * B],
        [0.195 * B, 0.085 * B],
        [0.115 * B, 0.078 * B],
        [0.005 * B, 0.070 * B]
    ], L.cheekThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * B, bevelSegments: 2 }), 0.14);
    const cheekMesh = markNamedPart(makeMesh('halberd_axe_cheek_core', cheekGeo, matIron));
    cheekMesh.position.set(0, L.headMidY, 0);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    // Gilded Brass Filigree Bridge Arch (+7mm step per side over cheek_core)
    const trimArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * B, -0.056 * B],
        [0.11 * B, -0.062 * B],
        [0.155 * B, -0.018 * B],
        [0.155 * B, 0.025 * B],
        [0.105 * B, 0.064 * B],
        [0.01 * B, 0.058 * B]
    ], L.trimThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * B, bevelSegments: 2 }), 0.14);
    const trimArchMesh = markNamedPart(makeMesh('halberd_axe_trim_arch', trimArchGeo, matBrass));
    trimArchMesh.position.set(0, L.headMidY, 0);
    animGroup.add(trimArchMesh);
    trimArchGeo.dispose();

    // Recessed Side Fuller Panels on Cheek Core
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(0.012 * S, 0.068 * B, 0.072 * B, 0.010 * S, 0.006 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fuller = makeMesh(`halberd_axe_fuller_${tag}`, fullerGeo, matBrass);
        fuller.position.set(sx * (L.cheekThickX * 0.5 + 0.004 * S), L.headMidY, 0.185 * B);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    // 6. Rear Armor-Piercing Fluke / Crow's Beak (-Z)
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.01 * B, -0.036 * B],
        [-0.09 * B, -0.030 * B],
        [-0.17 * B, -0.055 * B],
        [-0.23 * B, -0.095 * B],
        [-0.19 * B, -0.010 * B],
        [-0.11 * B, 0.044 * B],
        [-0.01 * B, 0.052 * B]
    ], L.bladeThickX * 1.05, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * B, bevelSegments: 2 }), 0.16);
    const flukeMesh = markNamedPart(makeMesh('halberd_back_fluke', flukeGeo, matBlade));
    flukeMesh.position.set(0, L.headMidY + 0.015 * B, 0);
    animGroup.add(flukeMesh);
    flukeGeo.dispose();

    const flukeCollarGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.trimThickX * 0.92, 0.098 * B, 0.056 * B, 0.010 * S, 2, 2.4),
        0.13
    );
    const flukeCollar = makeMesh('halberd_back_fluke_collar', flukeCollarGeo, matBrass);
    flukeCollar.position.set(0, L.headMidY + 0.015 * B, -0.048 * B);
    animGroup.add(flukeCollar);
    flukeCollarGeo.dispose();

    // 7. Top Faceted Diamond Thrusting Pike (+Y Tip)
    const pikeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.pikeLen, 0.068 * B, 0.088 * B, 0.038 * S, 0.30),
        0.16
    );
    const pikeMesh = markNamedPart(makeMesh('halberd_top_pike', pikeGeo, matBlade));
    pikeMesh.position.set(0, L.headTopY - 0.015 * S, 0);
    animGroup.add(pikeMesh);
    pikeGeo.dispose();

    const pikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.headTopY - 0.006 * S],
        [L.rCollar * 1.05, L.headTopY],
        [L.rCollar * 0.78, L.headTopY + 0.036 * S],
        [0, L.headTopY + 0.040 * S]
    ], 8), 0.14);
    animGroup.add(makeMesh('halberd_top_pike_collar', pikeCollarGeo, matIron));
    pikeCollarGeo.dispose();

    // 8. Focal Energy Core (core_pivot) + Brass Bezels & Socket Rivets
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headMidY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.12);
    corePivot.add(makeMesh('halberd_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.92, 0.0085 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bezel = makeMesh(`halberd_core_bezel_${tag}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.trimThickX * 0.5 + 0.005 * S), L.headMidY, L.coreZ);
        animGroup.add(bezel);
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`halberd_socket_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.socketThickX * 0.50), L.headMidY + sz * (L.headH * 0.34), 0);
            animGroup.add(riv);
        }
    }
    bezelGeo.dispose();
    rivetGeo.dispose();

    // 9. 256px Heraldic Crest Decal on Unobstructed Socket Cheek (+X & -X)
    const crestMat = makeCanvasDecal('mat_hlb_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('halberd_socket_crest_l', socketMesh, crestMat, [0.056 * S, 0.088 * B], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('halberd_socket_crest_r', socketMesh, crestMat, [0.056 * S, 0.088 * B], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Optional Skinned War Tassel Mounted Below Head Collar (<= 0.15m)
    if (hasWarTassel) {
        const ringY = L.headBaseY - 0.032 * S;
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('halberd_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, ringY, L.rCollar * 0.92);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S],
            [0.014 * S, -0.010 * S],
            [0.016 * S, 0.006 * S],
            [0, 0.014 * S]
        ], 8), 0.12);
        const bead = makeMesh('halberd_tassel_bead', beadGeo, matBrass);
        bead.position.set(0, ringY - 0.022 * S, L.rCollar * 0.96);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.028 * S, L.rCollar * 0.96], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('halberd_war_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, 0.014 * S],
            [0.010 * S, -0.142 * S, 0.022 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.pikeTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_halberd_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([socketMesh, axeBladeMesh, flukeMesh, pikeMesh], { name: 'col_halberd_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}