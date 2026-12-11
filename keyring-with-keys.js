// Asset: keyring_with_keys | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted split-coil keyring with swivel clasp, multi-profile warded keys, stitched leather fob & rune gem.
export const meta = {
    id: 'keyring_with_keys',
    name: 'Keyring with Keys',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'key_item'],
    sceneTags: ['keyring', 'keys', 'brass', 'loot', 'pickup', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalTheme: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'royal_silver', 'dungeon_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasLeatherFob: { type: 'boolean', group: 'structure', default: true },
        ringRadius: { type: 'number', group: 'proportion', default: 0.088, min: 0.072, max: 0.108, step: 0.006 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Brass Keyring', values: { metalTheme: 'antique_brass', accentColor: '', keyCount: 4, hasLeatherFob: true, ringRadius: 0.088, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Cellar Ring', values: { metalTheme: 'dungeon_iron', accentColor: '', keyCount: 2, hasLeatherFob: false, ringRadius: 0.072, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Royal Treasury Bundle', values: { metalTheme: 'royal_silver', accentColor: '#2F6FD6', keyCount: 5, hasLeatherFob: true, ringRadius: 0.108, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Rune Keyring', values: { metalTheme: 'antique_brass', accentColor: '#00E5FF', keyCount: 4, hasLeatherFob: true, ringRadius: 0.094, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Silver Warden Keys', values: { metalTheme: 'royal_silver', accentColor: '#C93B4B', keyCount: 3, hasLeatherFob: false, ringRadius: 0.096, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'iron_padlock_prop', 'dungeon_wooden_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalTheme = pick(options.metalTheme, ['antique_brass', 'royal_silver', 'dungeon_iron'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyCount = clampInt(options.keyCount, 2, 5, 4);
    const hasLeatherFob = options.hasLeatherFob !== undefined ? Boolean(options.hasLeatherFob) : true;
    const ringRadius = clamp(options.ringRadius, 0.072, 0.108, 0.088);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ metalTheme, accentColor, keyCount, hasLeatherFob, ringRadius, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        antique_brass: { primary: '#D4A24C', secondary: '#4A515C', copper: '#C47D3B', leather: '#6B3E26', gem: '#FF9E2C' },
        royal_silver: { primary: '#C4CFD9', secondary: '#525B68', copper: '#D8AC4E', leather: '#2F466C', gem: '#00E5FF' },
        dungeon_iron: { primary: '#636B78', secondary: '#3A404A', copper: '#B58442', leather: '#523421', gem: '#FF3B6B' }
    };
    const pal = PALETTES[metalTheme] || PALETTES.antique_brass;
    const gemHex = resolveHex(accentColor, pal.gem);
    const leatherHex = accentColor ? resolveHex(accentColor, pal.leather) : pal.leather;

    const L = strictLayout({
        S,
        keyCount,
        hasLeatherFob,
        rRing: ringRadius * S,
        rTube: 0.0115 * S,
        ringY: 0.024 * S,
        zRing: -0.045 * S,
        rJump: 0.0185 * S,
        rJumpTube: 0.0046 * S,
        keyThick: 0.011 * S,
        rShaft: 0.0085 * S,
        fobW: 0.068 * S,
        fobH: 0.015 * S,
        fobL: 0.118 * S
    });

    const matPrimary = makeMat('mat_keyring_primary', 'metal_hardware', {
        color: pal.primary, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_keyring_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matCopper = makeMat('mat_keyring_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_fob_leather', 'primary_surface', {
        color: leatherHex, roughness: 0.76, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matStitch = makeMat('mat_fob_stitch', 'cloth_accent', {
        color: '#E6D4B8', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matGem = makeMat('mat_rune_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFobDecal = makeCanvasDecal('mat_fob_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E0B25A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F5DCA0';
        ctx.lineWidth = w * 0.016;
        ctx.setLineDash([w * 0.04, w * 0.025]);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.70, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#F5DCA0';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.10, w * 0.095, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.055, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.055, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.085, cy + h * 0.20);
        ctx.lineTo(cx - w * 0.085, cy + h * 0.20);
        ctx.closePath();
        ctx.fill();

        ctx.font = `700 ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#E0B25A';
        ctx.fillText('KEY', cx, cy + h * 0.28, w * 0.45);
    }, { size: 512, clipCircle: true, roughness: 0.52, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalTheme] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.gem);
        const lCol = applied.accentColor ? rHex(applied.accentColor, p.leather) : p.leather;
        if (matByName.mat_keyring_primary) matByName.mat_keyring_primary.color.set(p.primary);
        if (matByName.mat_keyring_secondary) matByName.mat_keyring_secondary.color.set(p.secondary);
        if (matByName.mat_keyring_copper) matByName.mat_keyring_copper.color.set(p.copper);
        if (matByName.mat_fob_leather) matByName.mat_fob_leather.color.set(lCol);
        if (matByName.mat_rune_gem) {
            matByName.mat_rune_gem.color.set(g);
            setDayEmissive(matByName.mat_rune_gem, g, 0.30);
            setNightEmissive(matByName.mat_rune_gem, g, 1.45);
        }
    });

    const makeCirclePts = (cx, cy, r, segs, clockwise = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
            pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Primary Split-Coil Keyring (1.75-turn helical coil)
    const coilPts = [];
    const coilSegs = 40;
    const totalTurns = 1.75;
    for (let i = 0; i <= coilSegs; i++) {
        const u = i / coilSegs;
        const ang = -Math.PI * 0.65 + u * Math.PI * 2 * totalTurns;
        const yOff = (u - 0.5) * L.rTube * 1.42;
        const rVar = L.rRing + Math.sin(u * Math.PI) * 0.0018 * S;
        coilPts.push([Math.sin(ang) * rVar, L.ringY + yOff, L.zRing + Math.cos(ang) * rVar]);
    }
    const coilGeo = bakeConvexEdgeHighlight(makeTaperedTube(coilPts, L.rTube, 44, 10, { profile: 'round', capEnds: true }));
    animGroup.add(markNamedPart(makeMesh('keyring_split_coil', coilGeo, matPrimary)));
    coilGeo.dispose();

    // Decorative keeper sleeve on rear-right of coil
    const sleeveAng = Math.PI * 0.78;
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.011 * S], [L.rTube * 1.38, -0.011 * S], [L.rTube * 1.52, -0.004 * S],
        [L.rTube * 1.52, 0.004 * S], [L.rTube * 1.38, 0.011 * S], [0, 0.011 * S]
    ], 12));
    const sleeveMesh = makeMesh('keyring_coil_sleeve', sleeveGeo, matCopper);
    sleeveMesh.position.set(Math.sin(sleeveAng) * L.rRing, L.ringY + L.rTube * 0.22, L.zRing + Math.cos(sleeveAng) * L.rRing);
    sleeveMesh.rotation.set(Math.PI * 0.5, -sleeveAng, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    // 2. Rear Swivel Belt-Clasp Assembly (at theta = PI, extending -Z for rich back_34 detail)
    const claspGroup = makeGroup('keyring_swivel_clasp');
    claspGroup.position.set(0, L.ringY, L.zRing - L.rRing);
    animGroup.add(claspGroup);

    const claspRingPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        claspRingPts.push([0, Math.sin(a) * L.rJump * 1.05, -0.006 * S + Math.cos(a) * L.rJump * 1.05]);
    }
    const claspLinkGeo = bakeConvexEdgeHighlight(makeTaperedTube(claspRingPts, L.rJumpTube * 1.15, 18, 8, { closed: true }));
    claspGroup.add(makeMesh('clasp_anchor_link', claspLinkGeo, matCopper));
    claspLinkGeo.dispose();

    const swivelBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.0155 * S, 0.008 * S], [0.0125 * S, 0.018 * S],
        [0.0165 * S, 0.026 * S], [0.014 * S, 0.036 * S], [0, 0.038 * S]
    ], 14));
    const swivelBarrel = markNamedPart(makeMesh('clasp_swivel_barrel', swivelBarrelGeo, matSecondary));
    swivelBarrel.position.set(0, 0, -0.018 * S);
    swivelBarrel.rotation.x = -Math.PI * 0.5;
    claspGroup.add(swivelBarrel);
    swivelBarrelGeo.dispose();

    const hookPts = [
        [0, 0, -0.048 * S],
        [0.022 * S, 0.002 * S, -0.062 * S],
        [0.026 * S, 0.005 * S, -0.095 * S],
        [0.012 * S, 0.007 * S, -0.118 * S],
        [-0.012 * S, 0.007 * S, -0.118 * S],
        [-0.024 * S, 0.004 * S, -0.096 * S],
        [-0.019 * S, 0.001 * S, -0.064 * S],
        [0, 0, -0.048 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, 0.0072 * S, 24, 8, { closed: true }));
    claspGroup.add(markNamedPart(makeMesh('clasp_shackle_loop', hookGeo, matPrimary)));
    hookGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.3));
    const leverMesh = makeMesh('clasp_spring_lever', leverGeo, matCopper);
    leverMesh.position.set(-0.024 * S, 0.003 * S, -0.078 * S);
    leverMesh.rotation.y = 0.25;
    claspGroup.add(leverMesh);
    leverGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.018 * S, 8);
    const pinMesh = makeMesh('clasp_hinge_pin', pinGeo, matSecondary);
    pinMesh.position.set(-0.020 * S, 0.003 * S, -0.065 * S);
    claspGroup.add(pinMesh);
    pinGeo.dispose();

    // 3. Procedural Key Builder (Bow + Jump-Ring + Turned Shaft + Warded Bit)
    const buildKey = (cfg) => {
        const keyGroup = makeGroup(`key_${cfg.id}_group`);
        const bx = Math.sin(cfg.theta) * L.rRing;
        const bz = L.zRing + Math.cos(cfg.theta) * L.rRing;
        keyGroup.position.set(bx, L.ringY + cfg.yOff, bz);
        keyGroup.rotation.set(cfg.pitch || 0, cfg.theta, cfg.roll || 0);
        animGroup.add(keyGroup);

        // Jump-ring wrapping main split coil & connecting into bow eyelet
        const jPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            jPts.push([0, Math.sin(a) * L.rJump, 0.008 * S + Math.cos(a) * L.rJump]);
        }
        const jGeo = bakeConvexEdgeHighlight(makeTaperedTube(jPts, L.rJumpTube, 16, 8, { closed: true }));
        keyGroup.add(makeMesh(`key_${cfg.id}_jump_ring`, jGeo, cfg.trimMat));
        jGeo.dispose();

        // Sculpted Bow (2D u -> +X, v -> +Z via rotation.x = +PI/2)
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cfg.bowPts, L.keyThick, 0.0022 * S, {
            bevelSegments: 2,
            holes: cfg.bowHoles
        }));
        const bowMesh = markNamedPart(makeMesh(`key_${cfg.id}_bow`, bowGeo, cfg.bodyMat));
        bowMesh.rotation.x = Math.PI * 0.5;
        bowMesh.position.set(0, 0, 0.016 * S);
        keyGroup.add(bowMesh);
        bowGeo.dispose();

        // Turned Shaft (Lathe along +Y rotated +PI/2 around X -> +Z)
        const shaftStartZ = 0.016 * S + cfg.bowLen - 0.006 * S;
        const sLen = cfg.shaftLen;
        const rS = L.rShaft * cfg.shaftScale;
        const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rS * 1.45, 0], [rS * 1.55, 0.009 * S], [rS * 1.12, 0.015 * S],
            [rS * 1.05, sLen * 0.22], [rS * 1.38, sLen * 0.26], [rS * 1.02, sLen * 0.30],
            [rS * 0.96, sLen * 0.88], [rS * 1.24, sLen * 0.94], [rS * 0.72, sLen], [0, sLen]
        ], 12));
        const shaftMesh = markNamedPart(makeMesh(`key_${cfg.id}_shaft`, shaftGeo, cfg.bodyMat));
        shaftMesh.rotation.x = Math.PI * 0.5;
        shaftMesh.position.set(0, 0, shaftStartZ);
        keyGroup.add(shaftMesh);
        shaftGeo.dispose();

        // Decorative collar band at neck of shaft
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rS * 1.55, 0], [rS * 1.72, 0.006 * S], [rS * 1.55, 0.012 * S], [0, 0.012 * S]
        ], 12));
        const collarMesh = makeMesh(`key_${cfg.id}_collar`, collarGeo, cfg.trimMat);
        collarMesh.rotation.x = Math.PI * 0.5;
        collarMesh.position.set(0, 0, shaftStartZ + 0.002 * S);
        keyGroup.add(collarMesh);
        collarGeo.dispose();

        // Warded Bit (teeth) sticking out along +X (or -X) near shaft tip
        const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cfg.bitPts, L.keyThick * 0.78, 0.0018 * S, {
            bevelSegments: 2
        }));
        const bitMesh = markNamedPart(makeMesh(`key_${cfg.id}_bit`, bitGeo, cfg.bodyMat));
        bitMesh.rotation.x = Math.PI * 0.5;
        bitMesh.position.set(0, 0, shaftStartZ + sLen * 0.56);
        keyGroup.add(bitMesh);
        bitGeo.dispose();

        // Raised ward rib on top of bit for crisp 3/4 specular catch
        const ribGeo = makeRoundedBox(cfg.bitSpan * 0.62, L.keyThick * 0.32, 0.007 * S, 0.002 * S, 1, 2.2);
        const ribMesh = makeMesh(`key_${cfg.id}_bit_rib`, ribGeo, cfg.trimMat);
        ribMesh.position.set(cfg.bitDir * cfg.bitSpan * 0.44, L.keyThick * 0.42, shaftStartZ + sLen * 0.72);
        keyGroup.add(ribMesh);
        ribGeo.dispose();

        return { keyGroup, shaftStartZ };
    };

    // Key 1: Master Skeleton Key (Hero center-left/front, quatrefoil bow + luminous rune gem in core_pivot)
    const bow1Pts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const lobe = 1 + 0.18 * Math.cos(a * 4);
        bow1Pts.push([Math.cos(a) * 0.024 * S * lobe, 0.026 * S + Math.sin(a) * 0.026 * S * lobe]);
    }
    const key1 = buildKey({
        id: 'master',
        theta: 0.21,
        yOff: 0.005 * S,
        pitch: 0.04,
        roll: 0.06,
        bodyMat: matPrimary,
        trimMat: matCopper,
        bowPts: bow1Pts,
        bowHoles: [makeCirclePts(0, 0.009 * S, 0.0065 * S, 10, true)],
        bowLen: 0.052 * S,
        shaftLen: 0.168 * S,
        shaftScale: 1.08,
        bitDir: 1,
        bitSpan: 0.036 * S,
        bitPts: [
            [-0.003 * S, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S], [0.022 * S, 0.012 * S],
            [0.022 * S, 0.022 * S], [0.034 * S, 0.022 * S], [0.034 * S, 0.035 * S],
            [0.016 * S, 0.035 * S], [0.016 * S, 0.044 * S], [0.038 * S, 0.044 * S],
            [0.038 * S, 0.056 * S], [-0.003 * S, 0.056 * S]
        ]
    });

    // Brass medallion bezel + core_pivot rune gem on Master Skeleton Key bow
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0135 * S, 0], [0.0155 * S, 0.004 * S], [0.012 * S, 0.0085 * S], [0, 0.007 * S]
    ], 12));
    const bezelMesh = makeMesh('master_key_gem_bezel', bezelGeo, matCopper);
    bezelMesh.position.set(0, L.keyThick * 0.42, 0.045 * S);
    key1.keyGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', key1.keyGroup, [0, L.keyThick * 0.48 + 0.006 * S, 0.045 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const gemRaw = new THREE.OctahedronGeometry(0.0115 * S, 0);
    gemRaw.scale(1.0, 0.65, 1.0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('master_key_rune_gem', gemGeo, matGem)));
    gemGeo.dispose();

    // Key 2: Vault Diamond-Bow Key (center-right)
    const bow2Pts = [
        [0, 0], [0.024 * S, 0.022 * S], [0, 0.046 * S], [-0.024 * S, 0.022 * S]
    ];
    buildKey({
        id: 'vault',
        theta: -0.42,
        yOff: 0.001 * S,
        pitch: 0.02,
        roll: -0.05,
        bodyMat: matCopper,
        trimMat: matPrimary,
        bowPts: bow2Pts,
        bowHoles: [makeCirclePts(0, 0.012 * S, 0.006 * S, 10, true)],
        bowLen: 0.046 * S,
        shaftLen: 0.146 * S,
        shaftScale: 1.0,
        bitDir: -1,
        bitSpan: 0.032 * S,
        bitPts: [
            [0.003 * S, 0], [-0.030 * S, 0], [-0.030 * S, 0.014 * S], [-0.016 * S, 0.014 * S],
            [-0.016 * S, 0.028 * S], [-0.033 * S, 0.028 * S], [-0.033 * S, 0.045 * S], [0.003 * S, 0.045 * S]
        ]
    });

    // Key 3: Forged Dungeon Iron Key (if keyCount >= 3)
    if (L.keyCount >= 3) {
        const bow3Pts = [
            [-0.014 * S, 0], [0.014 * S, 0], [0.023 * S, 0.018 * S],
            [0.018 * S, 0.042 * S], [0, 0.048 * S], [-0.018 * S, 0.042 * S], [-0.023 * S, 0.018 * S]
        ];
        buildKey({
            id: 'dungeon',
            theta: -1.10,
            yOff: -0.002 * S,
            pitch: 0.01,
            roll: 0.04,
            bodyMat: matSecondary,
            trimMat: matPrimary,
            bowPts: bow3Pts,
            bowHoles: [makeCirclePts(0, 0.011 * S, 0.006 * S, 10, true)],
            bowLen: 0.048 * S,
            shaftLen: 0.132 * S,
            shaftScale: 1.04,
            bitDir: -1,
            bitSpan: 0.030 * S,
            bitPts: [
                [0.003 * S, 0], [-0.028 * S, 0], [-0.028 * S, 0.010 * S], [-0.014 * S, 0.010 * S],
                [-0.014 * S, 0.019 * S], [-0.030 * S, 0.019 * S], [-0.030 * S, 0.030 * S],
                [-0.014 * S, 0.030 * S], [-0.014 * S, 0.038 * S], [-0.028 * S, 0.038 * S],
                [-0.028 * S, 0.048 * S], [0.003 * S, 0.048 * S]
            ]
        });
    }

    // Key 4: Treasury Arch-Bow Key (if keyCount >= 4)
    if (L.keyCount >= 4) {
        const bow4Pts = makeCirclePts(0, 0.022 * S, 0.022 * S, 16, false);
        buildKey({
            id: 'treasury',
            theta: 0.90,
            yOff: -0.002 * S,
            pitch: 0.01,
            roll: -0.04,
            bodyMat: matPrimary,
            trimMat: matSecondary,
            bowPts: bow4Pts,
            bowHoles: [makeCirclePts(0, 0.010 * S, 0.006 * S, 10, true)],
            bowLen: 0.044 * S,
            shaftLen: 0.126 * S,
            shaftScale: 0.94,
            bitDir: 1,
            bitSpan: 0.028 * S,
            bitPts: [
                [-0.003 * S, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0.014 * S, 0.012 * S],
                [0.014 * S, 0.026 * S], [0.029 * S, 0.026 * S], [0.029 * S, 0.042 * S], [-0.003 * S, 0.042 * S]
            ]
        });
    }

    // Key 5: Secret Cellar Hex-Bow Key (if keyCount >= 5)
    if (L.keyCount >= 5) {
        const bow5Pts = makeCirclePts(0, 0.021 * S, 0.021 * S, 6, false);
        buildKey({
            id: 'cellar',
            theta: 1.54,
            yOff: 0.002 * S,
            pitch: 0.03,
            roll: 0.05,
            bodyMat: matSecondary,
            trimMat: matCopper,
            bowPts: bow5Pts,
            bowHoles: [makeCirclePts(0, 0.010 * S, 0.0058 * S, 8, true)],
            bowLen: 0.042 * S,
            shaftLen: 0.114 * S,
            shaftScale: 0.90,
            bitDir: 1,
            bitSpan: 0.025 * S,
            bitPts: [
                [-0.003 * S, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.012 * S, 0.016 * S],
                [0.012 * S, 0.028 * S], [0.025 * S, 0.028 * S], [0.025 * S, 0.040 * S], [-0.003 * S, 0.040 * S]
            ]
        });
    }

    // 4. Stitched Leather Key Fob with Brass Grommet, Corner Rivets & Guild Crest Decal
    if (L.hasLeatherFob) {
        const fobTheta = -1.82;
        const fobGroup = makeGroup('keyring_leather_fob_group');
        fobGroup.position.set(
            Math.sin(fobTheta) * L.rRing,
            L.ringY + 0.001 * S,
            L.zRing + Math.cos(fobTheta) * L.rRing
        );
        fobGroup.rotation.set(0.02, fobTheta, -0.03);
        animGroup.add(fobGroup);

        const fobLinkPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            fobLinkPts.push([0, Math.sin(a) * L.rJump, 0.009 * S + Math.cos(a) * L.rJump]);
        }
        const fobLinkGeo = bakeConvexEdgeHighlight(makeTaperedTube(fobLinkPts, L.rJumpTube * 1.05, 16, 8, { closed: true }));
        fobGroup.add(makeMesh('fob_jump_ring', fobLinkGeo, matCopper));
        fobLinkGeo.dispose();

        const fobBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fobW, L.fobH, L.fobL, 0.006 * S, 2, 2.35));
        const fobBodyMesh = markNamedPart(makeMesh('fob_leather_body', fobBodyGeo, matLeather));
        fobBodyMesh.position.set(0, 0, 0.018 * S + L.fobL * 0.5);
        fobGroup.add(fobBodyMesh);
        fobBodyGeo.dispose();

        // Stitched welt frame inset cleanly above leather surface
        const weltGeo = makeRoundedBox(L.fobW * 0.84, L.fobH * 0.28, L.fobL * 0.86, 0.003 * S, 1, 2.3);
        const weltMesh = makeMesh('fob_stitch_welt', weltGeo, matStitch);
        weltMesh.position.set(0, L.fobH * 0.42, 0.018 * S + L.fobL * 0.5);
        fobGroup.add(weltMesh);
        weltGeo.dispose();

        // Brass grommet collar at neck of leather fob
        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0055 * S, -L.fobH * 0.60], [0.0125 * S, -L.fobH * 0.60],
            [0.014 * S, -L.fobH * 0.35], [0.014 * S, L.fobH * 0.35],
            [0.0125 * S, L.fobH * 0.60], [0.0055 * S, L.fobH * 0.60],
            [0.0055 * S, -L.fobH * 0.60]
        ], 14));
        const grommetMesh = markNamedPart(makeMesh('fob_brass_grommet', grommetGeo, matCopper));
        grommetMesh.position.set(0, 0, 0.032 * S);
        fobGroup.add(grommetMesh);
        grommetGeo.dispose();

        // Corner brass studs on tail end of fob
        const studGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        for (const [si, sx] of [[-1, -0.34], [1, 0.34]]) {
            const stud = makeMesh(`fob_rivet_${si < 0 ? 'r' : 'l'}`, studGeo, matPrimary);
            stud.position.set(sx * L.fobW, L.fobH * 0.50, 0.018 * S + L.fobL * 0.88);
            fobGroup.add(stud);
        }
        studGeo.dispose();

        // Circular Guild Crest Decal mounted unobstructed on top face (+Y) toward tail (+Z -> -V)
        mountSurfaceDecal('fob_guild_crest_decal', fobBodyMesh, matFobDecal, [L.fobW * 0.72, L.fobW * 0.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [0, -0.012 * S], parent: fobGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.ringY + 0.02 * S, 0.03 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_keyring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}