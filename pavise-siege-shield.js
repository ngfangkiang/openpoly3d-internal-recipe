// Asset: pavise_siege_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-hero medieval siege pavise with central spine, heraldic boss, rear forearm straps & folding prop strut.
// Pivot: grip-center [0,0,0], shield face +Z, rear straps/strut -Z, sockets: grip (shield) + tip_fx.

export const meta = {
    id: 'pavise_siege_shield',
    name: 'Pavise Siege Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'deployable_cover', 'energy_core'],
    sceneTags: ['shield', 'pavise', 'siege', 'medieval', 'paladin', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.22, min: 0.98, max: 1.42, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.82, step: 0.04 },
        propStrutMode: { type: 'select', group: 'structure', default: 'deployed', options: ['deployed', 'stowed', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Siege Pavise',
            values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.22, shieldWidth: 0.68, propStrutMode: 'deployed', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Skirmisher Pavise',
            values: { rarity: 'rare', accentColor: '', shieldHeight: 0.98, shieldWidth: 0.54, propStrutMode: 'none', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Imperial Bastion Wall',
            values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.42, shieldWidth: 0.82, propStrutMode: 'deployed', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonward Bulwark',
            values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.24, shieldWidth: 0.70, propStrutMode: 'stowed', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Breacher',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.12, shieldWidth: 0.76, propStrutMode: 'stowed', nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['heavy_siege_crossbow', 'golden_aegis_greatsword', 'knight_tower_shield', 'siege_battering_ram'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.98, 1.42, 1.22);
    const shieldWidth = clamp(options.shieldWidth, 0.54, 0.82, 0.68);
    const propStrutMode = pick(options.propStrutMode, ['deployed', 'stowed', 'none'], 'deployed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, propStrutMode, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8B5E38', trim: '#8F9AA8', iron: '#3A414A', brass: '#C29A52', leather: '#523420', cloth: '#2F6FD6', heraldBg: '#244A86', glow: '#2F81F7' },
        epic: { wood: '#6F4930', trim: '#70638E', iron: '#2C313A', brass: '#C89B54', leather: '#452A34', cloth: '#7B46B8', heraldBg: '#3D245E', glow: '#A371F7' },
        legendary: { wood: '#9C6B3F', trim: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', heraldBg: '#8F2432', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const h = shieldHeight * S;
    const w = shieldWidth * S;
    const halfH = h * 0.5;
    const halfW = w * 0.5;
    const boardThick = 0.048 * S;
    const boardBackZ = 0.068 * S;
    const boardCenterZ = boardBackZ + boardThick * 0.5;
    const boardFrontZ = boardBackZ + boardThick;
    const spineThick = 0.046 * S;
    const spineFrontZ = boardFrontZ + spineThick - 0.008 * S;

    const L = strictLayout({
        S, h, w, halfH, halfW,
        boardThick, boardBackZ, boardCenterZ, boardFrontZ,
        spineThick, spineFrontZ,
        topY: halfH + 0.04 * S,
        botY: -halfH + 0.04 * S,
        gripLen: 0.24 * S,
        rGrip: 0.022 * S,
        rBoss: 0.142 * S,
        rBossCap: 0.112 * S,
        rRivet: 0.013 * S,
        rSpike: 0.026 * S,
        spikeLen: 0.135 * S,
        rCore: 0.036 * S,
        strutHingeY: halfH * 0.42,
        strutHingeZ: boardBackZ - 0.034 * S,
        deployRad: propStrutMode === 'deployed' ? 0.46 : 0.09,
        hasPropStrut: propStrutMode !== 'none'
    });

    const matWood = makeMat('mat_pavise_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pavise_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_pavise_steel', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_pavise_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_pavise_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_pavise_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pavise_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pavise_wood) matByName.mat_pavise_wood.color.set(p.wood);
        if (matByName.mat_pavise_steel) matByName.mat_pavise_steel.color.set(p.trim);
        if (matByName.mat_pavise_iron) matByName.mat_pavise_iron.color.set(p.iron);
        if (matByName.mat_pavise_brass) matByName.mat_pavise_brass.color.set(p.brass);
        if (matByName.mat_pavise_leather) matByName.mat_pavise_leather.color.set(p.leather);
        if (matByName.mat_pavise_cloth) matByName.mat_pavise_cloth.color.set(p.cloth);
        if (matByName.mat_pavise_gem) {
            matByName.mat_pavise_gem.color.set(g);
            setDayEmissive(matByName.mat_pavise_gem, g, 0.30);
            setNightEmissive(matByName.mat_pavise_gem, g, 1.45);
        }
    });

    // 1. Primary sculpted pavise timber body (widest at armored shoulders, tapered to iron-shod base)
    const bodyPts = [
        [-L.halfW * 0.62, L.botY],
        [L.halfW * 0.62, L.botY],
        [L.halfW * 0.88, L.botY + L.h * 0.24],
        [L.halfW * 1.00, L.botY + L.h * 0.72],
        [L.halfW * 0.90, L.topY - L.h * 0.08],
        [L.halfW * 0.42, L.topY],
        [-L.halfW * 0.42, L.topY],
        [-L.halfW * 0.90, L.topY - L.h * 0.08],
        [-L.halfW * 1.00, L.botY + L.h * 0.72],
        [-L.halfW * 0.88, L.botY + L.h * 0.24]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.boardThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.08);
    const bodyMesh = markNamedPart(makeMesh('pavise_timber_body', bodyGeo, matWood));
    bodyMesh.position.set(0, 0, L.boardCenterZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Signature central vertical pavise keel/spine ridge (+Z)
    const spineWTop = L.w * 0.22;
    const spineWBot = L.w * 0.16;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-spineWBot * 0.5, L.botY + 0.04 * S],
        [spineWBot * 0.5, L.botY + 0.04 * S],
        [spineWTop * 0.56, L.botY + L.h * 0.55],
        [spineWTop * 0.5, L.topY - 0.04 * S],
        [0, L.topY - 0.01 * S],
        [-spineWTop * 0.5, L.topY - 0.04 * S],
        [-spineWTop * 0.56, L.botY + L.h * 0.55]
    ], L.spineThick, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('pavise_front_spine', spineGeo, matSteel));
    spineMesh.position.set(0, 0, L.boardFrontZ + L.spineThick * 0.5 - 0.008 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // 3. Upper armored brow hood / crossbow rest flange + side shoulder flanges
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.84, -0.042 * S],
        [L.halfW * 0.84, -0.042 * S],
        [L.halfW * 0.94, 0.024 * S],
        [L.halfW * 0.44, 0.072 * S],
        [-L.halfW * 0.44, 0.072 * S],
        [-L.halfW * 0.94, 0.024 * S]
    ], L.boardThick + 0.036 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const browMesh = markNamedPart(makeMesh('pavise_brow_hood', browGeo, matIron));
    browMesh.position.set(0, L.topY - 0.036 * S, L.boardCenterZ + 0.010 * S);
    animGroup.add(browMesh);
    browGeo.dispose();

    // Side forged iron rim guards (left & right)
    const rimPts = [
        [-0.028 * S, L.botY + 0.05 * S],
        [0.028 * S, L.botY + 0.05 * S],
        [0.034 * S, L.botY + L.h * 0.72],
        [0.022 * S, L.topY - 0.06 * S],
        [-0.022 * S, L.topY - 0.06 * S],
        [-0.034 * S, L.botY + L.h * 0.72]
    ];
    for (const sx of [-1, 1]) {
        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.h * 0.62, L.boardThick + 0.022 * S, 0.012 * S, 2, 2.4));
        const rim = markNamedPart(makeMesh(`pavise_rim_${sx > 0 ? 'l' : 'r'}`, rimGeo, matIron));
        rim.position.set(sx * (L.halfW * 0.94), L.botY + L.h * 0.56, L.boardCenterZ + 0.004 * S);
        rim.rotation.z = sx * -0.095;
        animGroup.add(rim);
        rimGeo.dispose();

        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.042 * S, 0.014 * S, 2, 2.5));
        const flange = makeMesh(`pavise_shoulder_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        flange.position.set(sx * (L.halfW * 0.96), L.botY + L.h * 0.76, L.boardFrontZ + 0.008 * S);
        flange.rotation.z = sx * 0.18;
        animGroup.add(flange);
        flangeGeo.dispose();
    }
    void rimPts;

    // Horizontal iron crossbands (upper, mid, lower) stepping proud of wood board
    const bandSpecs = [
        { name: 'pavise_band_top', y: L.botY + L.h * 0.76, wScale: 0.94 },
        { name: 'pavise_band_mid', y: L.botY + L.h * 0.44, wScale: 0.90 },
        { name: 'pavise_band_bot', y: L.botY + L.h * 0.16, wScale: 0.74 }
    ];
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const bs of bandSpecs) {
        const bw = L.w * bs.wScale;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5));
        const band = markNamedPart(makeMesh(bs.name, bandGeo, matIron));
        band.position.set(0, bs.y, L.boardFrontZ + 0.005 * S);
        animGroup.add(band);
        bandGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`${bs.name}_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (bw * 0.42), bs.y, L.boardFrontZ + 0.017 * S);
            animGroup.add(riv);
        }
    }

    // 4. Bottom armored iron shoe + twin forged siege ground spikes
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.68, 0.072 * S, L.boardThick + 0.026 * S, 0.014 * S, 2, 2.5));
    const shoeMesh = markNamedPart(makeMesh('pavise_bot_shoe', shoeGeo, matIron));
    shoeMesh.position.set(0, L.botY + 0.024 * S, L.boardCenterZ + 0.004 * S);
    animGroup.add(shoeMesh);
    shoeGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpike * 0.16, 0.018 * S],
        [L.rSpike * 0.72, L.spikeLen * 0.62],
        [L.rSpike * 1.15, L.spikeLen * 0.88],
        [L.rSpike * 1.15, L.spikeLen],
        [0, L.spikeLen]
    ], 8), 0.14);
    for (const sx of [-1, 1]) {
        const sp = markNamedPart(makeMesh(`pavise_ground_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSteel));
        sp.position.set(sx * (L.halfW * 0.42), L.botY - L.spikeLen + 0.016 * S, L.boardCenterZ);
        animGroup.add(sp);
    }
    spikeGeo.dispose();

    // 5. Front hammered circular heraldic boss medallion (+Z unobstructed cap) + 512px heraldry decal
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss, 0],
        [L.rBoss, 0.014 * S],
        [L.rBossCap + 0.012 * S, 0.032 * S],
        [L.rBossCap, 0.038 * S],
        [0, 0.038 * S]
    ], 16), 0.14);
    bossGeo.rotateX(Math.PI * 0.5);
    const bossMesh = markNamedPart(makeMesh('pavise_front_boss', bossGeo, matBrass));
    bossMesh.position.set(0, L.botY + L.h * 0.52, L.spineFrontZ - 0.006 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_pavise_heraldry', (ctx2d, cw, ch) => {
        drawCivilizationMotif(ctx2d, cw, ch, 'medieval_heraldry', {
            bgColor: pal.heraldBg, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cw * 0.5, ch * 0.5, cw * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.moveTo(cw * 0.5, ch * 0.22);
        ctx2d.lineTo(cw * 0.68, ch * 0.46);
        ctx2d.lineTo(cw * 0.5, ch * 0.78);
        ctx2d.lineTo(cw * 0.32, ch * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    const decalDiam = L.rBossCap * 1.72;
    mountSurfaceDecal('pavise_heraldry_decal', bossMesh, heraldryMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric battle-field iron repair patch on upper-right flank
    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.018 * S, 0.008 * S, 2, 2.5));
    const patch = markNamedPart(makeMesh('pavise_repair_plate', patchGeo, matSteel));
    patch.position.set(-L.halfW * 0.52, L.botY + L.h * 0.62, L.boardFrontZ + 0.004 * S);
    patch.rotation.z = 0.14;
    animGroup.add(patch);
    patchGeo.dispose();
    for (const dx of [-0.036 * S, 0.036 * S]) {
        const pr = makeMesh(`pavise_repair_rivet_${dx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
        pr.position.set(-L.halfW * 0.52 + dx, L.botY + L.h * 0.62 + dx * 0.14, L.boardFrontZ + 0.014 * S);
        animGroup.add(pr);
    }

    // 6. Upper brow energy core bezel + core_pivot (localized night emissive accent)
    const coreY = L.topY - 0.095 * S;
    const coreZ = L.spineFrontZ + 0.010 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCore * 1.48, 0],
        [L.rCore * 1.48, 0.018 * S],
        [L.rCore * 1.12, 0.032 * S],
        [0, 0.032 * S]
    ], 8), 0.14);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('pavise_core_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, coreY, L.spineFrontZ - 0.008 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('pavise_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 7. Detailed rear (-Z) ergonomics: vertical battens, sculpted grip at [0,0,0], forearm cushion & buckled leather straps
    for (const sx of [-1, 1]) {
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.h * 0.78, 0.028 * S, 0.008 * S, 2, 2.4));
        const batten = markNamedPart(makeMesh(`pavise_rear_batten_${sx > 0 ? 'l' : 'r'}`, battenGeo, matWood));
        batten.position.set(sx * (L.halfW * 0.50), L.botY + L.h * 0.50, L.boardBackZ - 0.008 * S);
        animGroup.add(batten);
        battenGeo.dispose();

        for (const ry of [L.botY + L.h * 0.76, L.botY + L.h * 0.24]) {
            const br = makeMesh(`pavise_rear_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
            br.position.set(sx * (L.halfW * 0.50), ry, L.boardBackZ - 0.022 * S);
            animGroup.add(br);
        }
    }
    rivetGeo.dispose();

    // Sculpted vertical grip bar strictly centered at [0, 0, 0] for blind-plug hand_l/hand_r mounting
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'pavise_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    makeStrutBetween('pavise_grip_bracket_t', [0, gripRes.topY - 0.012 * S, 0], [0, gripRes.topY + 0.032 * S, L.boardCenterZ], [0.016 * S, 0.018 * S], matIron, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('pavise_grip_bracket_b', [0, gripRes.pommelBottomY + 0.016 * S, 0], [0, gripRes.pommelBottomY - 0.028 * S, L.boardCenterZ], [0.016 * S, 0.018 * S], matIron, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });

    // Quilted rear leather forearm cushion pad below grip
    const cushionGeo = makeRoundedBox(0.20 * S, 0.26 * S, 0.036 * S, 0.016 * S, 2, 2.35);
    const cushion = markNamedPart(makeMesh('pavise_arm_cushion', cushionGeo, matLeather));
    cushion.position.set(0, -0.25 * S, L.boardBackZ - 0.012 * S);
    animGroup.add(cushion);
    cushionGeo.dispose();

    // Twin curved buckled leather forearm straps spanning across rear cushion
    for (const [idx, sy] of [-0.19 * S, -0.31 * S].entries()) {
        const strapPts = [
            [-0.145 * S, sy, L.boardBackZ + 0.008 * S],
            [-0.105 * S, sy, L.boardBackZ - 0.056 * S],
            [0, sy, L.boardBackZ - 0.082 * S],
            [0.105 * S, sy, L.boardBackZ - 0.056 * S],
            [0.145 * S, sy, L.boardBackZ + 0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        const strapMesh = markNamedPart(makeMesh(`pavise_arm_strap_${idx + 1}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.016 * S, 0.006 * S, 2, 2.5));
        const buckle = makeMesh(`pavise_strap_buckle_${idx + 1}`, buckleGeo, matBrass);
        buckle.position.set(0.095 * S, sy, L.boardBackZ - 0.058 * S);
        buckle.rotation.y = -0.45;
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    // 8. Structure Knob: Articulated rear folding siege prop/kickstand strut (propStrutMode !== 'none')
    if (L.hasPropStrut) {
        const hingeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.084 * S, 0.048 * S, 0.010 * S, 2, 2.5));
        const hingeBox = markNamedPart(makeMesh('pavise_strut_bracket', hingeBoxGeo, matIron));
        hingeBox.position.set(0, L.strutHingeY, L.boardBackZ - 0.016 * S);
        animGroup.add(hingeBox);
        hingeBoxGeo.dispose();

        const propPivot = markNamedPart(mountPivotAtLocal('prop_strut_pivot', animGroup, [0, L.strutHingeY, L.strutHingeZ], {
            role: 'hinge_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 48] }, defaultOpenRatio: propStrutMode === 'deployed' ? 0.58 : 0.12
        }));
        const propOffset = makeOffsetGroup(propPivot, 'prop_strut_offset', { rot: [L.deployRad, 0, 0] });

        const strutLen = (L.strutHingeY - (L.botY - L.spikeLen * 0.72)) / Math.cos(0.46);
        const strutShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, strutLen, 0.038 * S, 0.010 * S, 2, 2.4));
        const strutShaft = markNamedPart(makeMesh('pavise_prop_strut', strutShaftGeo, matWood));
        strutShaft.position.set(0, -strutLen * 0.5, 0);
        propOffset.add(strutShaft);
        strutShaftGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.010 * S, 0.020 * S],
            [0.026 * S, 0.075 * S],
            [0.028 * S, 0.105 * S],
            [0, 0.105 * S]
        ], 8), 0.14);
        const ferrule = makeMesh('pavise_prop_ferrule', ferruleGeo, matIron);
        ferrule.position.set(0, -strutLen - 0.078 * S, 0);
        propOffset.add(ferrule);
        ferruleGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.048 * S, 0.008 * S, 2, 2.5));
        const collar = makeMesh('pavise_prop_collar', collarGeo, matBrass);
        collar.position.set(0, -0.022 * S, 0);
        propOffset.add(collar);
        collarGeo.dispose();
    }

    // 9. Asymmetric hanging campaign pennant tassel on right shoulder ring
    const ringX = L.halfW * 0.84;
    const ringY = L.topY - 0.11 * S;
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const shoulderRing = makeMesh('pavise_pennant_ring', ringGeo, matBrass);
    shoulderRing.position.set(ringX, ringY, L.boardCenterZ);
    animGroup.add(shoulderRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringX, ringY - 0.014 * S, L.boardCenterZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('pavise_campaign_tassel', [
        [0, 0, 0], [0.010 * S, -0.068 * S, -0.008 * S], [0.018 * S, -0.142 * S, -0.014 * S]
    ], [0.018 * S, 0.026 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
    }

    // 10. Hardware sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, coreY, L.spineFrontZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_pavise_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}