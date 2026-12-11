// Asset: keychain_with_keys | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Sculpted brass split-ring keychain with 3-5 distinct fanned keys, swivel carabiner, hotel leather fob & glow lantern charm.

export const meta = {
    id: 'keychain_with_keys',
    name: 'Keychain With Keys',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'key_item', 'unlock_trigger'],
    sceneTags: ['keychain', 'keys', 'detective', 'mystery', 'loot', 'pickup', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_detective', options: ['brass_detective', 'silver_modern', 'antique_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        keyCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLeatherFob: { type: 'boolean', group: 'structure', default: true },
        fanSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Detective Master Set',
            values: { colorway: 'brass_detective', accentColor: '', keyCount: 4, hasLeatherFob: true, fanSpread: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Pocket Ring',
            values: { colorway: 'silver_modern', accentColor: '', keyCount: 3, hasLeatherFob: false, fanSpread: 0.80, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Janitor Full Bundle',
            values: { colorway: 'brass_detective', accentColor: '#FF9E2C', keyCount: 5, hasLeatherFob: true, fanSpread: 1.20, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Vault Ring',
            values: { colorway: 'antique_vault', accentColor: '#00E5FF', keyCount: 4, hasLeatherFob: true, fanSpread: 1.05, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Iron Skeleton Set',
            values: { colorway: 'antique_vault', accentColor: '#FF3B6B', keyCount: 5, hasLeatherFob: false, fanSpread: 1.10, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['vintage_brass_padlock', 'detective_magnifying_glass', 'leather_case_file_folder', 'antique_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_detective', 'silver_modern', 'antique_vault'], 'brass_detective');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const keyCount = clampInt(options.keyCount, 3, 5, 4);
    const hasLeatherFob = options.hasLeatherFob !== undefined ? Boolean(options.hasLeatherFob) : true;
    const fanSpread = clamp(options.fanSpread, 0.75, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, keyCount, hasLeatherFob, fanSpread, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        brass_detective: {
            brass: '#D4A24C', steel: '#B8C4D0', iron: '#4A525E', copper: '#C87849',
            leather: '#6E3F24', cap: '#C93B4B', glow: '#FF9E2C', labelNum: 'NO. 204'
        },
        silver_modern: {
            brass: '#C6D1DC', steel: '#D4DEE8', iron: '#525B68', copper: '#D4A24C',
            leather: '#2F4D7A', cap: '#2F6FD6', glow: '#00E5FF', labelNum: 'SUITE 08'
        },
        antique_vault: {
            brass: '#B8893E', steel: '#8E98A4', iron: '#3A414A', copper: '#9C5B34',
            leather: '#4B2E1E', cap: '#3B8C5A', glow: '#FF3B6B', labelNum: 'VAULT 19'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_detective;
    const glowHex = resolveHex(accentColor, pal.glow);
    const capHex = resolveHex(accentColor, pal.cap);

    const L = strictLayout({
        S,
        keyCount,
        hasLeatherFob: hasLeatherFob ? 1 : 0,
        fanSpread,
        rRing: 0.068 * S,
        rWire: 0.0085 * S,
        ringY: 0.020 * S,
        rJump: 0.015 * S,
        rJumpWire: 0.0038 * S,
        keyThick: 0.0095 * S,
        fobW: 0.070 * S,
        fobL: 0.118 * S,
        fobH: 0.018 * S,
        rCharm: 0.022 * S,
        charmH: 0.056 * S,
        carabinerL: 0.115 * S,
        carabinerW: 0.052 * S
    });

    const matBrass = makeMat('mat_keychain_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matSteel = makeMat('mat_keychain_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_keychain_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matCopper = makeMat('mat_keychain_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86, aoMode: 'warm'
    });
    const matLeather = makeMat('mat_fob_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matCap = makeMat('mat_key_cap', 'cloth_accent', {
        color: capHex, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matGlass = makeMat('mat_charm_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_charm_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFobDecal = makeCanvasDecal('mat_fob_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.08;
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = w * 0.032;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = '#C9973E';
        ctx.lineWidth = w * 0.012;
        ctx.strokeRect(pad * 1.65, pad * 1.65, w - pad * 3.3, h - pad * 3.3);
        ctx.fillStyle = '#E6BD6A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.21);
        ctx.lineTo(w * 0.60, h * 0.31);
        ctx.lineTo(w * 0.5, h * 0.41);
        ctx.lineTo(w * 0.40, h * 0.31);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3D1';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.135)}px Georgia, serif`;
        ctx.fillText(pal.labelNum, w * 0.5, h * 0.57, w * 0.72);
        ctx.fillStyle = '#E6BD6A';
        ctx.font = `bold ${Math.round(w * 0.075)}px sans-serif`;
        ctx.fillText('MASTER KEY', w * 0.5, h * 0.73, w * 0.70);
    }, { size: 512, roughness: 0.36, metalness: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_detective;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.cap);
        if (matByName.mat_keychain_brass) matByName.mat_keychain_brass.color.set(p.brass);
        if (matByName.mat_keychain_steel) matByName.mat_keychain_steel.color.set(p.steel);
        if (matByName.mat_keychain_iron) matByName.mat_keychain_iron.color.set(p.iron);
        if (matByName.mat_keychain_copper) matByName.mat_keychain_copper.color.set(p.copper);
        if (matByName.mat_fob_leather) matByName.mat_fob_leather.color.set(p.leather);
        if (matByName.mat_key_cap) matByName.mat_key_cap.color.set(c);
        if (matByName.mat_charm_core) {
            matByName.mat_charm_core.color.set(g);
            setDayEmissive(matByName.mat_charm_core, g, 0.32);
            setNightEmissive(matByName.mat_charm_core, g, 1.45);
        }
    });

    const makeCirclePts = (r, yVal, segs = 28) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.sin(a) * r, yVal, Math.cos(a) * r]);
        }
        return pts;
    };

    const makeJumpRing = (name, mat) => {
        const pts = [];
        const segs = 14;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([0, Math.sin(a) * L.rJump, Math.cos(a) * L.rJump + L.rJump * 0.55]);
        }
        const geo = makeTaperedTube(pts, L.rJumpWire, 16, 7, { closed: true });
        const mesh = makeMesh(name, geo, mat);
        geo.dispose();
        return mesh;
    };

    const makeHoleLoop = (cx, cy, r, segs = 12) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = -(i / segs) * Math.PI * 2;
            pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Primary Split Keyring (Double-Coil Brass Ring)
    const lowerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        makeCirclePts(L.rRing, L.ringY - 0.0045 * S, 28), L.rWire, 32, 8, { closed: true }
    ));
    animGroup.add(markNamedPart(makeMesh('keyring_lower_coil', lowerRingGeo, matBrass)));
    lowerRingGeo.dispose();

    const upperRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        makeCirclePts(L.rRing + 0.0018 * S, L.ringY + 0.0068 * S, 28), L.rWire * 0.96, 32, 8, { closed: true }
    ));
    animGroup.add(markNamedPart(makeMesh('keyring_upper_coil', upperRingGeo, matBrass)));
    upperRingGeo.dispose();

    const splitSeamGeo = makeRoundedBox(0.014 * S, 0.019 * S, 0.015 * S, 0.004 * S, 1, 2.3);
    const splitSeam = makeMesh('keyring_split_clasp', splitSeamGeo, matBrass);
    splitSeam.position.set(0, L.ringY + 0.001 * S, -L.rRing);
    animGroup.add(splitSeam);
    splitSeamGeo.dispose();

    // 2. Rear Swivel Carabiner Clasp (-Z, 180 deg) with Articulated Spring Gate
    const carabinerGroup = makeGroup('carabiner_assembly');
    carabinerGroup.position.set(0, L.ringY + 0.001 * S, -L.rRing);
    carabinerGroup.rotation.y = Math.PI;
    animGroup.add(carabinerGroup);

    carabinerGroup.add(makeJumpRing('carabiner_link_ring', matBrass));

    const swivelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.015 * S, 0.008 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], 12));
    const swivelCollar = makeMesh('carabiner_swivel_collar', swivelCollarGeo, matBrass);
    swivelCollar.rotation.x = Math.PI * 0.5;
    swivelCollar.position.set(0, 0, 0.016 * S);
    carabinerGroup.add(markNamedPart(swivelCollar));
    swivelCollarGeo.dispose();

    const cBodyPts = [
        [0.012 * S, 0, 0.034 * S],
        [0.024 * S, 0, 0.044 * S],
        [0.028 * S, 0, 0.078 * S],
        [0.022 * S, 0, 0.106 * S],
        [0.0, 0, 0.118 * S],
        [-0.022 * S, 0, 0.106 * S],
        [-0.027 * S, 0, 0.076 * S],
        [-0.021 * S, 0, 0.044 * S],
        [-0.012 * S, 0, 0.034 * S]
    ];
    const cBodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(cBodyPts, 0.0072 * S, 24, 8, { capEnds: true }));
    carabinerGroup.add(markNamedPart(makeMesh('carabiner_body_frame', cBodyGeo, matSteel)));
    cBodyGeo.dispose();

    const gatePivot = mountPivotAtLocal('carabiner_gate_pivot', carabinerGroup, [0.022 * S, 0, 0.048 * S], {
        role: 'spring_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-32, 0] }
    });
    const gateGeo = makeRoundedBox(0.010 * S, 0.011 * S, 0.048 * S, 0.003 * S, 1, 2.3);
    const gateMesh = makeMesh('carabiner_spring_gate', gateGeo, matBrass);
    gateMesh.position.set(0.003 * S, 0, 0.024 * S);
    gatePivot.add(markNamedPart(gateMesh));
    gateGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.015 * S, 8);
    const gateRivet = makeMesh('carabiner_hinge_rivet', rivetGeo, matIron);
    gatePivot.add(gateRivet);
    rivetGeo.dispose();

    // 3. Key Builder Helpers & 5 Distinct Sculpted Keys
    const mountKeyOnRing = (name, angDeg, yShift) => {
        const ang = THREE.MathUtils.degToRad(angDeg);
        const g = makeGroup(name);
        g.position.set(Math.sin(ang) * L.rRing, L.ringY + yShift, Math.cos(ang) * L.rRing);
        g.rotation.y = ang;
        animGroup.add(g);
        return g;
    };

    // Key 1: Hero Brass Master Key (0 deg center)
    {
        const k1 = mountKeyOnRing('key_master_brass', 0, 0.003 * S);
        k1.add(makeJumpRing('key1_jump_ring', matBrass));

        const bowPts = [
            [-0.014 * S, 0.014 * S], [-0.026 * S, 0.026 * S], [-0.025 * S, 0.048 * S],
            [-0.012 * S, 0.062 * S], [0.012 * S, 0.062 * S], [0.025 * S, 0.048 * S],
            [0.026 * S, 0.026 * S], [0.014 * S, 0.014 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, L.keyThick * 1.15, 0.0025 * S, {
            cornerRadius: 0.006 * S, holes: [makeHoleLoop(0, 0.028 * S, 0.008 * S, 12)]
        }));
        const bowMesh = makeMesh('key1_master_bow', bowGeo, matBrass);
        bowMesh.rotation.x = Math.PI * 0.5;
        k1.add(markNamedPart(bowMesh));
        bowGeo.dispose();

        const collarGeo = makeRoundedBox(0.022 * S, L.keyThick * 1.45, 0.014 * S, 0.003 * S, 1, 2.3);
        const collar = makeMesh('key1_neck_collar', collarGeo, matCopper);
        collar.position.set(0, 0, 0.066 * S);
        k1.add(collar);
        collarGeo.dispose();

        const bladePts = [
            [-0.0065 * S, 0.064 * S], [-0.0065 * S, 0.168 * S], [0.003 * S, 0.178 * S],
            [0.016 * S, 0.172 * S], [0.016 * S, 0.156 * S], [0.009 * S, 0.151 * S],
            [0.018 * S, 0.143 * S], [0.018 * S, 0.128 * S], [0.008 * S, 0.122 * S],
            [0.015 * S, 0.114 * S], [0.015 * S, 0.100 * S], [0.0065 * S, 0.094 * S],
            [0.0065 * S, 0.064 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.keyThick * 0.78, 0.0018 * S, {
            cornerRadius: 0.0012 * S
        }));
        const bladeMesh = makeMesh('key1_master_blade', bladeGeo, matBrass);
        bladeMesh.rotation.x = Math.PI * 0.5;
        k1.add(markNamedPart(bladeMesh));
        bladeGeo.dispose();
    }

    // Key 2: Brushed Steel House Key (+36 * fanSpread deg)
    {
        const k2 = mountKeyOnRing('key_house_steel', 36 * L.fanSpread, -0.004 * S);
        k2.add(makeJumpRing('key2_jump_ring', matSteel));

        const bowPts = [
            [-0.014 * S, 0.014 * S], [-0.023 * S, 0.032 * S], [-0.019 * S, 0.052 * S],
            [0.0, 0.058 * S], [0.019 * S, 0.052 * S], [0.023 * S, 0.032 * S], [0.014 * S, 0.014 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, L.keyThick, 0.0022 * S, {
            cornerRadius: 0.005 * S, holes: [makeHoleLoop(0, 0.027 * S, 0.0075 * S, 12)]
        }));
        const bowMesh = makeMesh('key2_house_bow', bowGeo, matSteel);
        bowMesh.rotation.x = Math.PI * 0.5;
        k2.add(markNamedPart(bowMesh));
        bowGeo.dispose();

        const bladePts = [
            [-0.006 * S, 0.054 * S], [-0.006 * S, 0.152 * S], [0.004 * S, 0.162 * S],
            [0.014 * S, 0.152 * S], [0.009 * S, 0.144 * S], [0.015 * S, 0.136 * S],
            [0.008 * S, 0.127 * S], [0.015 * S, 0.118 * S], [0.009 * S, 0.109 * S],
            [0.013 * S, 0.100 * S], [0.006 * S, 0.092 * S], [0.006 * S, 0.054 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.keyThick * 0.72, 0.0016 * S, {
            cornerRadius: 0.001 * S
        }));
        const bladeMesh = makeMesh('key2_house_blade', bladeGeo, matSteel);
        bladeMesh.rotation.x = Math.PI * 0.5;
        k2.add(markNamedPart(bladeMesh));
        bladeGeo.dispose();

        const ribGeo = makeRoundedBox(0.005 * S, L.keyThick * 1.05, 0.082 * S, 0.0015 * S, 1, 2.2);
        const rib = makeMesh('key2_keyway_rib', ribGeo, matIron);
        rib.position.set(-0.001 * S, 0, 0.104 * S);
        k2.add(rib);
        ribGeo.dispose();
    }

    // Key 3: Antique Iron Skeleton / Vault Key (-36 * fanSpread deg)
    {
        const k3 = mountKeyOnRing('key_skeleton_iron', -36 * L.fanSpread, -0.004 * S);
        k3.add(makeJumpRing('key3_jump_ring', matIron));

        const bowPts = [
            [-0.016 * S, 0.016 * S], [-0.024 * S, 0.032 * S], [-0.016 * S, 0.052 * S],
            [0.0, 0.058 * S], [0.016 * S, 0.052 * S], [0.024 * S, 0.032 * S], [0.016 * S, 0.016 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, L.keyThick * 1.1, 0.0025 * S, {
            cornerRadius: 0.007 * S, holes: [makeHoleLoop(0, 0.034 * S, 0.010 * S, 14)]
        }));
        const bowMesh = makeMesh('key3_skeleton_bow', bowGeo, matIron);
        bowMesh.rotation.x = Math.PI * 0.5;
        k3.add(markNamedPart(bowMesh));
        bowGeo.dispose();

        const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.054 * S], [0.0095 * S, 0.054 * S], [0.0095 * S, 0.068 * S],
            [0.0062 * S, 0.072 * S], [0.0062 * S, 0.158 * S], [0.0085 * S, 0.164 * S],
            [0.0072 * S, 0.172 * S], [0, 0.174 * S]
        ], 12));
        const shaftMesh = makeMesh('key3_skeleton_shaft', shaftGeo, matIron);
        shaftMesh.rotation.x = Math.PI * 0.5;
        k3.add(markNamedPart(shaftMesh));
        shaftGeo.dispose();

        const bitPts = [
            [0.004 * S, 0.130 * S], [0.026 * S, 0.130 * S], [0.026 * S, 0.143 * S],
            [0.015 * S, 0.143 * S], [0.015 * S, 0.151 * S], [0.026 * S, 0.151 * S],
            [0.026 * S, 0.164 * S], [0.004 * S, 0.164 * S]
        ];
        const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.keyThick * 0.72, 0.0015 * S, {
            cornerRadius: 0.001 * S
        }));
        const bitMesh = makeMesh('key3_skeleton_bit', bitGeo, matIron);
        bitMesh.rotation.x = Math.PI * 0.5;
        k3.add(bitMesh);
        bitGeo.dispose();
    }

    // Key 4: Compact Copper Padlock Key (+72 * fanSpread deg, when keyCount >= 4)
    if (keyCount >= 4) {
        const k4 = mountKeyOnRing('key_padlock_copper', 72 * L.fanSpread, 0.002 * S);
        k4.add(makeJumpRing('key4_jump_ring', matCopper));

        const bowPts = [
            [-0.018 * S, 0.016 * S], [-0.020 * S, 0.048 * S], [0.020 * S, 0.048 * S], [0.018 * S, 0.016 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bowPts, L.keyThick, 0.0022 * S, {
            cornerRadius: 0.006 * S, holes: [makeHoleLoop(0, 0.027 * S, 0.007 * S, 12)]
        }));
        const bowMesh = makeMesh('key4_padlock_bow', bowGeo, matCopper);
        bowMesh.rotation.x = Math.PI * 0.5;
        k4.add(markNamedPart(bowMesh));
        bowGeo.dispose();

        const bladePts = [
            [-0.0055 * S, 0.046 * S], [-0.0055 * S, 0.124 * S], [0.003 * S, 0.132 * S],
            [0.013 * S, 0.124 * S], [0.008 * S, 0.114 * S], [0.014 * S, 0.104 * S],
            [0.007 * S, 0.094 * S], [0.012 * S, 0.084 * S], [0.0055 * S, 0.076 * S],
            [0.0055 * S, 0.046 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.keyThick * 0.72, 0.0015 * S, {
            cornerRadius: 0.001 * S
        }));
        const bladeMesh = makeMesh('key4_padlock_blade', bladeGeo, matCopper);
        bladeMesh.rotation.x = Math.PI * 0.5;
        k4.add(markNamedPart(bladeMesh));
        bladeGeo.dispose();
    }

    // Key 5: Vinyl-Capped Utility Key (-72 * fanSpread deg, when keyCount >= 5)
    if (keyCount >= 5) {
        const k5 = mountKeyOnRing('key_utility_capped', -72 * L.fanSpread, 0.002 * S);
        k5.add(makeJumpRing('key5_jump_ring', matSteel));

        const capPts = [
            [-0.015 * S, 0.014 * S], [-0.023 * S, 0.028 * S], [-0.023 * S, 0.050 * S],
            [-0.014 * S, 0.058 * S], [0.014 * S, 0.058 * S], [0.023 * S, 0.050 * S],
            [0.023 * S, 0.028 * S], [0.015 * S, 0.014 * S]
        ];
        const capGeo = makeBeveledExtrude(capPts, L.keyThick * 1.45, 0.0032 * S, {
            cornerRadius: 0.006 * S, holes: [makeHoleLoop(0, 0.027 * S, 0.0075 * S, 12)]
        });
        const capMesh = makeMesh('key5_vinyl_cap', capGeo, matCap);
        capMesh.rotation.x = Math.PI * 0.5;
        k5.add(markNamedPart(capMesh));
        capGeo.dispose();

        const bladePts = [
            [-0.006 * S, 0.054 * S], [-0.006 * S, 0.142 * S], [0.003 * S, 0.150 * S],
            [0.014 * S, 0.140 * S], [0.008 * S, 0.130 * S], [0.014 * S, 0.120 * S],
            [0.008 * S, 0.110 * S], [0.013 * S, 0.100 * S], [0.006 * S, 0.092 * S],
            [0.006 * S, 0.054 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.keyThick * 0.72, 0.0015 * S, {
            cornerRadius: 0.001 * S
        }));
        const bladeMesh = makeMesh('key5_utility_blade', bladeGeo, matSteel);
        bladeMesh.rotation.x = Math.PI * 0.5;
        k5.add(markNamedPart(bladeMesh));
        bladeGeo.dispose();
    }

    // 4. Vintage Leather Hotel Fob (+134 deg rear-left, when hasLeatherFob)
    if (hasLeatherFob) {
        const fobGroup = mountKeyOnRing('leather_hotel_fob', 134, 0.002 * S);
        fobGroup.add(makeJumpRing('fob_jump_ring', matBrass));

        const fobStrapGeo = makeRoundedBox(0.026 * S, L.fobH * 0.78, 0.030 * S, 0.004 * S, 1, 2.3);
        const fobStrap = makeMesh('fob_leather_tab', fobStrapGeo, matLeather);
        fobStrap.position.set(0, 0, 0.026 * S);
        fobGroup.add(fobStrap);
        fobStrapGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0055 * S, -L.fobH * 0.56], [0.0105 * S, -L.fobH * 0.56],
            [0.0105 * S, L.fobH * 0.56], [0.0055 * S, L.fobH * 0.56]
        ], 14));
        const grommet = makeMesh('fob_brass_grommet', grommetGeo, matBrass);
        grommet.position.set(0, 0, 0.022 * S);
        fobGroup.add(grommet);
        grommetGeo.dispose();

        const fobBodyGeo = makeRoundedBox(L.fobW, L.fobH, L.fobL, 0.007 * S, 2, 2.4);
        const fobBody = makeMesh('fob_leather_body', fobBodyGeo, matLeather);
        fobBody.position.set(0, 0, 0.036 * S + L.fobL * 0.5);
        fobGroup.add(markNamedPart(fobBody));
        fobBodyGeo.dispose();

        mountSurfaceDecal('fob_plaque_decal', fobBody, matFobDecal, [L.fobW * 0.80, L.fobL * 0.82], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: fobGroup
        });

        const studGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        for (const [si, sx] of [-0.020 * S, 0.020 * S].entries()) {
            const stud = makeMesh(`fob_brass_rivet_${si + 1}`, studGeo, matBrass);
            stud.position.set(sx, L.fobH * 0.5 + 0.0015 * S, 0.044 * S);
            fobGroup.add(stud);
        }
        studGeo.dispose();
    }

    // 5. Luminous Mini-Lantern Charm (-134 deg rear-right) with Standard core_pivot
    {
        const charmGroup = mountKeyOnRing('glow_lantern_charm', -134, 0.006 * S);
        charmGroup.add(makeJumpRing('charm_jump_ring', matBrass));

        const bailGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.3);
        const bail = makeMesh('charm_lantern_bail', bailGeo, matBrass);
        bail.position.set(0, 0, 0.024 * S);
        charmGroup.add(bail);
        bailGeo.dispose();

        const lanternCenterZ = 0.056 * S;
        const capBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.020 * S], [L.rCharm * 0.86, -0.020 * S],
            [L.rCharm * 1.08, -0.010 * S], [L.rCharm * 0.96, -0.006 * S], [0, -0.006 * S]
        ], 14));
        const capBot = makeMesh('charm_lantern_base_cap', capBotGeo, matBrass);
        capBot.position.set(0, 0, lanternCenterZ);
        charmGroup.add(markNamedPart(capBot));
        capBotGeo.dispose();

        const capTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.032 * S], [L.rCharm * 1.04, 0.032 * S],
            [L.rCharm * 0.80, 0.044 * S], [0.007 * S, 0.050 * S], [0, 0.052 * S]
        ], 14));
        const capTop = makeMesh('charm_lantern_top_cap', capTopGeo, matBrass);
        capTop.position.set(0, 0, lanternCenterZ);
        charmGroup.add(markNamedPart(capTop));
        capTopGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -0.007 * S], [L.rCharm * 0.88, -0.007 * S],
            [L.rCharm * 0.94, 0.013 * S], [L.rCharm * 0.88, 0.033 * S], [0, 0.033 * S]
        ], 14);
        const glassMesh = makeMesh('charm_lantern_glass', glassGeo, matGlass, false);
        glassMesh.position.set(0, 0, lanternCenterZ);
        charmGroup.add(markNamedPart(glassMesh));
        glassGeo.dispose();

        const strutGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.046 * S, 6);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + Math.PI * 0.25;
            const strut = makeMesh(`charm_cage_strut_${i + 1}`, strutGeo, matBrass);
            strut.position.set(Math.cos(a) * L.rCharm * 0.96, 0.013 * S, lanternCenterZ + Math.sin(a) * L.rCharm * 0.96);
            charmGroup.add(strut);
        }
        strutGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', charmGroup, [0, 0.013 * S, lanternCenterZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const coreGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rCharm * 0.52, 0.0], [0, 0.014 * S]
        ], 6);
        corePivot.add(markNamedPart(makeMesh('charm_glow_crystal', coreGeo, matCore, false)));
        coreGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringY + 0.012 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_keychain_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}