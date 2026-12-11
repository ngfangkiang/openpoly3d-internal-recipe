// Asset: dungeon_iron_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m dungeon stone archway with articulated double-leaf wrought-iron gates, forged spearhead bars, heraldic keystone crest, and optional wall braziers.
// Grid-locked 2.000m seamless tiling with shared aoYRange, zero open-state hinge clipping, and walkable open-passage colliders.

export const meta = {
    id: 'dungeon_iron_gate',
    name: 'Dungeon Iron Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'iron', 'gate', 'arch', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_iron', options: ['crypt_iron', 'rust_oubliette', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Iron Gate',
            values: { colorway: 'crypt_iron', accentColor: '', wallHeight: 3.0, barCount: 3, hasBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cell Gate',
            values: { colorway: 'crypt_iron', accentColor: '', wallHeight: 2.6, barCount: 2, hasBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Citadel Gate',
            values: { colorway: 'obsidian_citadel', accentColor: '', wallHeight: 3.4, barCount: 4, hasBraziers: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Crypt Night',
            values: { colorway: 'crypt_iron', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 4, hasBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Oubliette Gate',
            values: { colorway: 'rust_oubliette', accentColor: '#3FB950', wallHeight: 3.2, barCount: 3, hasBraziers: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_wall', 'dungeon_portcullis_arch', 'dungeon_floor_grate', 'dungeon_torch_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_iron', 'rust_oubliette', 'obsidian_citadel'], 'crypt_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 2, 4, 3);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_iron: {
            stone: '#6B7482',
            trim: '#4D5563',
            iron: '#323842',
            brass: '#C99746',
            ember: '#FF9E2C',
            crestBg: '#3A414C'
        },
        rust_oubliette: {
            stone: '#646B66',
            trim: '#49504B',
            iron: '#4C3B34',
            brass: '#B6843E',
            ember: '#3FB950',
            crestBg: '#3D3530'
        },
        obsidian_citadel: {
            stone: '#484D59',
            trim: '#323640',
            iron: '#262B34',
            brass: '#D4A24C',
            ember: '#FF3B6B',
            crestBg: '#242830'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_iron;
    const emberHex = resolveHex(accentColor, pal.ember);

    const archW = 1.24;
    const hingeInset = 0.042;
    const leafGap = 0.024;
    const leafW = (archW - hingeInset * 2 - leafGap) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        archW,
        gateH: 2.08,
        sidePierW: (2.0 - archW) * 0.5,
        hingeInset,
        leafGap,
        leafW,
        leafH: 1.98,
        frameThick: 0.056,
        frameBarW: 0.048,
        kickH: 0.42,
        rBar: 0.015,
        rHinge: 0.024,
        rRing: 0.052,
        barCount,
        hasBraziers,
        openAmount
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const weatherPreset = roleProfile.weatheringPreset || 'subtle';

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherPreset,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: weatherPreset
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_gate_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_gate_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: emberHex,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = Math.max(4, w * 0.032);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.35,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 0.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_ember) {
            matByName.mat_gate_ember.color.set(eHex);
            setDayEmissive(matByName.mat_gate_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_gate_ember, eHex, 1.65);
        }
        if (matByName.mat_gate_crest) {
            setNightEmissive(matByName.mat_gate_crest, eHex, 0.25);
        }
    });

    // ---- 1. Primary 2.000m Seamless Stone Archway ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoW = L.sidePierW - 0.012;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.044, 0.014, 2, smoothVal);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.gateH - 0.14, L.wallD + 0.056, 0.014, 2, smoothVal));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.12, L.wallD + 0.084, 0.014, 2, smoothVal));

    const pierNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.archW * 0.5 + dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.archW * 0.5 + 0.065);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.gateH - 0.14) * 0.5 + 0.04, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(pilasterX, L.gateH - 0.06, 0);
        animGroup.add(cap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const threshold = markNamedPart(makeMesh(
        'gate_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.archW - 0.008, 0.046, L.wallD + 0.048, 0.010, 2, smoothVal)),
        matTrim
    ));
    threshold.position.set(0, 0.023, 0);
    animGroup.add(threshold);

    const headerH = L.wallH - L.corniceH - L.gateH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.archW, headerH, L.wallD, 0.010, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.gateH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingCap = makeMesh(
        'wall_top_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.048, L.wallD + 0.024, 0.010, 2, smoothVal)),
        matStone
    );
    copingCap.position.set(0, L.wallH + 0.016, 0);
    animGroup.add(copingCap);

    // Sculpted arch haunches & hero keystone
    const haunchPts = [
        [0.0, 0.0],
        [0.24, 0.0],
        [0.24, 0.24],
        [0.10, 0.24],
        [0.0, 0.10]
    ];
    const haunchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haunchPts, L.wallD + 0.068, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    const haunchL = makeMesh('arch_haunch_l', haunchGeo, matTrim);
    haunchL.position.set(-L.archW * 0.5 - 0.01, L.gateH - 0.24, 0);
    animGroup.add(haunchL);

    const haunchPtsR = haunchPts.map(([x, y]) => [-x, y]).reverse();
    const haunchGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(haunchPtsR, L.wallD + 0.068, 0.012, { axis: 'z', cornerRadius: 0.014 }));
    const haunchR = makeMesh('arch_haunch_r', haunchGeoR, matTrim);
    haunchR.position.set(L.archW * 0.5 + 0.01, L.gateH - 0.24, 0);
    animGroup.add(haunchR);
    haunchGeo.dispose();
    haunchGeoR.dispose();

    const archLintelBand = makeMesh(
        'arch_lintel_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.16, 0.11, L.wallD + 0.064, 0.012, 2, smoothVal)),
        matTrim
    );
    archLintelBand.position.set(0, L.gateH + 0.055, 0);
    animGroup.add(archLintelBand);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.145, 0.175], [0.145, 0.175], [0.105, -0.155], [-0.105, -0.155]],
        L.wallD + 0.108,
        0.014,
        { axis: 'z', cornerRadius: 0.014 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.gateH + 0.085, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_decal', keystone, matCrest, [0.19, 0.19], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: 'auto'
    });

    // Chiseled ashlar relief blocks (front +Z & back -Z) inboard of x = ±0.86m
    const ashlarSpecs = [
        [-0.81, 0.96, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.80, 1.38, L.wallD * 0.5 + 0.008, 0.24, 0.12],
        [-0.79, 2.28, L.wallD * 0.5 + 0.008, 0.22, 0.14],
        [0.81, 2.18, -L.wallD * 0.5 - 0.008, 0.22, 0.13],
        [-0.80, 1.46, -L.wallD * 0.5 - 0.008, 0.24, 0.12],
        [0.79, 0.86, -L.wallD * 0.5 - 0.008, 0.20, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.024, 0.008, 1, smoothVal);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // Back-side (-Z) heavy iron bar-lock brackets for 360-degree storytelling
    const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.14, 0.075, 0.010, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const rb = makeMesh(`rear_bar_bracket_${tag}`, rearBracketGeo, matIron);
        rb.position.set(sgn * (L.archW * 0.5 + 0.075), 1.06, -L.wallD * 0.5 - 0.036);
        animGroup.add(rb);
    }
    rearBracketGeo.dispose();

    // Subtle asymmetric hanging iron chain on left front pilaster
    const linkGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 10);
    for (let c = 0; c < 3; c++) {
        const link = makeMesh(`pilaster_chain_${c + 1}`, linkGeo, matIron);
        link.position.set(-L.archW * 0.5 - 0.07, 1.32 - c * 0.038, L.wallD * 0.5 + 0.038);
        link.rotation.y = (c % 2) * (Math.PI * 0.5);
        animGroup.add(link);
    }
    linkGeo.dispose();

    // ---- 2. Articulated Double-Leaf Wrought-Iron Gates ----
    const hingeZ = L.wallD * 0.5 - 0.068;
    const hingeGeo = makeLatheProfile([
        [0, -0.055],
        [L.rHinge * 0.9, -0.055],
        [L.rHinge, -0.035],
        [L.rHinge, 0.035],
        [L.rHinge * 0.9, 0.055],
        [0, 0.055]
    ], lodSeg(10, 8));
    const finialGeo = makeLatheProfile([
        [0, 0.0],
        [L.rBar * 1.45, 0.016],
        [L.rBar * 0.9, 0.034],
        [L.rBar * 1.7, 0.068],
        [L.rBar * 0.65, 0.125],
        [0, 0.165]
    ], lodSeg(6, 6));
    const rivetGeo = new THREE.SphereGeometry(0.011, 6, 5);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011, 6, lodSeg(14, 10));

    const leafHosts = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dirIn = -sgn;
        const hingeX = sgn * (L.archW * 0.5 - L.hingeInset);

        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, 0, hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn < 0 ? { y: [-95, 0] } : { y: [0, 95] },
            defaultOpenRatio: L.openAmount
        }));

        const openRotY = (sgn < 0 ? -1 : 1) * L.openAmount * 1.48;
        const leafOff = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, openRotY, 0] });
        leafHosts[tag] = leafOff;

        // Mechanical hinge knuckles bridging pilaster & outer stile
        for (const [hi, hy] of [[1, 0.42], [2, 1.56]]) {
            const knuckle = makeMesh(`gate_hinge_${tag}_${hi}`, hingeGeo, matIron);
            knuckle.position.set(0, hy, 0);
            leafOff.add(knuckle);

            const pintle = makeMesh(
                `gate_pintle_${tag}_${hi}`,
                makeRoundedBox(0.075, 0.046, 0.044, 0.006, 1, smoothVal),
                matIron
            );
            pintle.position.set(sgn * 0.036, hy, 0);
            animGroup.add(pintle);
        }

        // Perimeter frame: outer stile, inner stile, bottom/mid/top rails
        const outerStile = markNamedPart(makeMesh(
            `gate_stile_outer_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameBarW, L.leafH - 0.08, L.frameThick, 0.008, 2, smoothVal)),
            matIron
        ));
        outerStile.position.set(dirIn * (L.frameBarW * 0.5), L.leafH * 0.5 + 0.02, 0);
        leafOff.add(outerStile);

        const innerStile = makeMesh(
            `gate_stile_inner_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameBarW, L.leafH - 0.08, L.frameThick, 0.008, 2, smoothVal)),
            matIron
        );
        innerStile.position.set(dirIn * (L.leafW - L.frameBarW * 0.5), L.leafH * 0.5 + 0.02, 0);
        leafOff.add(innerStile);

        const railSpanW = L.leafW - L.frameBarW * 1.6;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.056, L.frameThick + 0.008, 0.008, 2, smoothVal));
        const railYs = [0.095, L.kickH + 0.08, 1.06, L.leafH - 0.14];
        for (let ri = 0; ri < railYs.length; ri++) {
            const rail = makeMesh(`gate_rail_${tag}_${ri + 1}`, railGeo, matIron);
            rail.position.set(dirIn * (L.leafW * 0.5), railYs[ri], 0);
            leafOff.add(rail);
        }
        railGeo.dispose();

        // Solid riveted kickplate + diagonal brace
        const kickPlate = makeMesh(
            `gate_kickplate_${tag}`,
            makeRoundedBox(railSpanW + 0.01, L.kickH - 0.02, L.frameThick * 0.58, 0.006, 1, smoothVal),
            matIron
        );
        kickPlate.position.set(dirIn * (L.leafW * 0.5), 0.095 + L.kickH * 0.5, 0);
        leafOff.add(kickPlate);

        makeStrutBetween(
            `gate_brace_${tag}`,
            [dirIn * L.frameBarW, 0.12, 0],
            [dirIn * (L.leafW - L.frameBarW), L.kickH + 0.06, 0],
            0.016,
            matIron,
            { embed: 0.014, radialSeg: 6, parent: leafOff }
        );

        // Chunky vinyl-chibi brass rivets along mid & top rails
        for (const rFrac of [0.22, 0.5, 0.78]) {
            for (const fSgn of [-1, 1]) {
                const riv = makeMesh(`gate_rivet_${tag}_${Math.round(rFrac * 100)}_${fSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(dirIn * (L.leafW * rFrac), 1.06, fSgn * (L.frameThick * 0.5 + 0.006));
                leafOff.add(riv);
            }
        }

        // Forged vertical iron bars + spearhead finials (controlled by barCount knob)
        const barH = L.leafH - 0.14 - (L.kickH + 0.08);
        const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar * 1.08, barH + 0.04, lodSeg(8, 6));
        const innerSpan = L.leafW - L.frameBarW * 2;
        for (let b = 0; b < L.barCount; b++) {
            const u = (b + 1) / (L.barCount + 1);
            const bx = dirIn * (L.frameBarW + innerSpan * u);
            const bar = makeMesh(`gate_bar_${tag}_${b + 1}`, barGeo, matIron);
            bar.position.set(bx, L.kickH + 0.08 + barH * 0.5, 0);
            leafOff.add(bar);

            const finial = makeMesh(`gate_finial_${tag}_${b + 1}`, finialGeo, matIron);
            finial.position.set(bx, L.leafH - 0.115, 0);
            leafOff.add(finial);
        }
        barGeo.dispose();

        // Pull rings on both front (+Z) and back (-Z) faces
        for (const fSgn of [-1, 1]) {
            const ringBoss = makeMesh(
                `gate_boss_${tag}_${fSgn > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.056, 0.072, 0.022, 0.008, 1, smoothVal),
                matBrass
            );
            ringBoss.position.set(dirIn * (L.leafW - 0.11), 1.06, fSgn * (L.frameThick * 0.5 + 0.011));
            leafOff.add(ringBoss);

            const ring = makeMesh(`gate_ring_${tag}_${fSgn > 0 ? 'f' : 'b'}`, ringGeo, matIron);
            ring.position.set(dirIn * (L.leafW - 0.11), 1.01, fSgn * (L.frameThick * 0.5 + 0.024));
            leafOff.add(ring);
        }

        // Center lockplate + brass escutcheon on right leaf
        if (tag === 'r') {
            const lockPlate = markNamedPart(makeMesh(
                'gate_lockplate',
                bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.19, L.frameThick + 0.024, 0.010, 2, smoothVal)),
                matIron
            ));
            lockPlate.position.set(dirIn * (L.leafW - 0.045), 1.06, 0);
            leafOff.add(lockPlate);

            const keyhole = makeMesh(
                'gate_keyhole_brass',
                makeRoundedBox(0.044, 0.082, L.frameThick + 0.032, 0.008, 1, smoothVal),
                matBrass
            );
            keyhole.position.set(dirIn * (L.leafW - 0.045), 1.06, 0);
            leafOff.add(keyhole);
        }
    }
    hingeGeo.dispose();
    finialGeo.dispose();
    rivetGeo.dispose();
    ringGeo.dispose();

    // ---- 3. Optional Wall-Mounted Iron Torch Braziers ----
    if (L.hasBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0.0],
            [0.032, 0.0],
            [0.055, 0.032],
            [0.088, 0.088],
            [0.094, 0.105],
            [0.072, 0.105],
            [0.046, 0.055],
            [0, 0.048]
        ], lodSeg(12, 8));
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.024, 0.008, 1, smoothVal));
        const armGeo = makeTaperedTube(
            [[0, -0.05, 0.0], [0, -0.02, 0.065], [0, 0.055, 0.115]],
            [0.014, 0.013, 0.016],
            8,
            lodSeg(8, 6)
        );
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const bx = sgn * 0.81;
            const by = 1.66;
            const bz = L.wallD * 0.5 + 0.010;

            const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, plateGeo, matIron));
            plate.position.set(bx, by, bz);
            animGroup.add(plate);

            const arm = makeMesh(`brazier_arm_${tag}`, armGeo, matIron);
            arm.position.set(bx, by, bz);
            animGroup.add(arm);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by + 0.048, bz + 0.115);
            animGroup.add(bowl);

            const trimRing = makeMesh(`brazier_ring_${tag}`, new THREE.TorusGeometry(0.092, 0.009, 6, 12), matBrass);
            trimRing.rotation.x = Math.PI * 0.5;
            trimRing.position.set(bx, by + 0.146, bz + 0.115);
            animGroup.add(trimRing);

            const flame = markNamedPart(makeMesh(`brazier_flame_${tag}`, flameGeo, matEmber, false));
            flame.position.set(bx, by + 0.175, bz + 0.115);
            flame.scale.set(0.95, 1.35, 0.95);
            animGroup.add(flame);
        }
        bowlGeo.dispose();
        plateGeo.dispose();
        armGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 4. Sockets & Walkable Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.05, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leafHosts.l, { name: 'col_gate_l', type: 'box', parentNode: leafHosts.l, layer: 'mechanism' });
    addAutoCollider(leafHosts.r, { name: 'col_gate_r', type: 'box', parentNode: leafHosts.r, layer: 'mechanism' });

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