// Asset: vaulted_gothic_portcullis_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked) | Rig: hinge_mechanism (prismatic portcullis + winch lever)

export const meta = {
    id: 'vaulted_gothic_portcullis_gate',
    name: 'Vaulted Gothic Portcullis Dungeon Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'portcullis_lift'],
    sceneTags: ['dungeon', 'gothic', 'portcullis', 'gate', 'arch', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crypt', options: ['obsidian_crypt', 'cathedral_limestone', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasWallBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Crypt Gate', values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 3.0, barCount: 5, hasWallBraziers: true, openAmount: 0.15, nightMode: false } },
        compact_min: { label: 'Low Bare Portcullis', values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 2.6, barCount: 3, hasWallBraziers: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Cathedral Raised', values: { colorway: 'cathedral_limestone', accentColor: '#D4A24C', wallHeight: 3.4, barCount: 7, hasWallBraziers: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Night', values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 5, hasWallBraziers: true, openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Mossy Catacomb Heavy', values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 2.8, barCount: 7, hasWallBraziers: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['dungeon_torch_brazier', 'dungeon_stone_wall_2m', 'dungeon_iron_lever', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crypt', 'cathedral_limestone', 'mossy_catacomb'], 'obsidian_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const rawBarCount = clampInt(options.barCount, 3, 7, 5);
    const barCount = rawBarCount % 2 === 0 ? rawBarCount + 1 : rawBarCount;
    const hasWallBraziers = options.hasWallBraziers !== undefined ? Boolean(options.hasWallBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasWallBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crypt: { stone: '#616A78', trim: '#444B57', darkStone: '#323842', iron: '#2F353F', brass: '#C89B46', wood: '#5A3A22', flame: '#FF9E2C', crestBg: '#2B303A' },
        cathedral_limestone: { stone: '#B9A68B', trim: '#8B7960', darkStone: '#655744', iron: '#383E48', brass: '#D4A24C', wood: '#6E4726', flame: '#FF9E2C', crestBg: '#4A3D2F' },
        mossy_catacomb: { stone: '#5B6A60', trim: '#414D45', darkStone: '#2E3731', iron: '#2D343B', brass: '#B5944E', wood: '#4D3828', flame: '#3FB950', crestBg: '#27312B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.44,
        dadoH: 0.44,
        corniceH: 0.22,
        gateW: 1.16,
        sidePierW: 0.42,
        springY: 1.48,
        archPeakY: 2.18,
        portcullisTopY: 1.74,
        portcullisLiftMax: Math.max(0.66, wallHeight - 0.22 - 1.76),
        rColumn: 0.062,
        rBar: 0.021,
        rRing: 0.048,
        smooth: roleProfile.smoothness || 2.55
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_gothic_soffit', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_portcullis_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_winch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matFlame = makeMat('mat_brazier_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_keystone_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: flameHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_soffit) matByName.mat_gothic_soffit.color.set(p.darkStone);
        if (matByName.mat_portcullis_iron) matByName.mat_portcullis_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_winch_wood) matByName.mat_winch_wood.color.set(p.wood);
        if (matByName.mat_brazier_flame) {
            matByName.mat_brazier_flame.color.set(f);
            setDayEmissive(matByName.mat_brazier_flame, f, 0.35);
            setNightEmissive(matByName.mat_brazier_flame, f, 1.55);
        }
    });

    // Helper: pointed Gothic lancet arch Y(x) for |x| <= gateW/2
    const halfGateW = L.gateW * 0.5;
    const archRise = L.archPeakY - L.springY;
    const evalArchY = (xAbs) => {
        const u = Math.min(1, Math.max(0, xAbs / halfGateW));
        return L.springY + archRise * Math.pow(1 - u * u, 0.72);
    };

    // 1. PRIMARY: Seamless 2.000m Side Piers, Vaulted Pointed Arch Spandrel & Cornice
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoW = L.sidePierW - 0.014;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.048, 0.014, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW - 0.010, 0.056, L.wallD + 0.072, 0.012, 1, L.smooth));
    const colShaftGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.28, 0], [L.rColumn * 1.28, 0.07], [L.rColumn * 1.04, 0.12],
        [L.rColumn, 0.16], [L.rColumn * 0.94, L.springY - L.dadoH - 0.14],
        [L.rColumn * 1.18, L.springY - L.dadoH - 0.06], [L.rColumn * 1.32, L.springY - L.dadoH], [0, L.springY - L.dadoH]
    ], 12);
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.11, L.wallD + 0.088, 0.014, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dadoX = sgn * (halfGateW + dadoW * 0.5 + 0.002);
        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(dadoX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(dadoX, L.dadoH + 0.024, 0);
        animGroup.add(dadoCap);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matTrim));
        impost.position.set(sgn * (halfGateW + 0.09), L.springY - 0.035, 0);
        animGroup.add(impost);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const col = makeMesh(`gothic_jamb_col_${tag}_${zTag}`, colShaftGeo, matTrim);
            col.position.set(sgn * (halfGateW + 0.065), L.dadoH - 0.01, zSgn * (L.wallD * 0.5 - 0.015));
            animGroup.add(col);
        }

        // Recessed iron portcullis guide track embedded in inner doorway jamb
        const track = makeMesh(`portcullis_track_${tag}`, makeRoundedBox(0.052, L.springY + 0.24, 0.11, 0.008, 1, 2.8), matIron);
        track.position.set(sgn * (halfGateW - 0.018), (L.springY + 0.24) * 0.5, 0);
        animGroup.add(track);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    colShaftGeo.dispose();
    impostGeo.dispose();

    // Pointed Gothic Arch Spandrel (hollow open passage below arch curve, butts cleanly at x = ±halfGateW)
    const archSteps = 14;
    const spandrelPts = [[-halfGateW, pierH], [halfGateW, pierH], [halfGateW, L.springY]];
    for (let i = archSteps; i >= 0; i--) {
        const u = i / archSteps;
        const x = halfGateW * u;
        spandrelPts.push([x, evalArchY(x)]);
    }
    for (let i = 1; i <= archSteps; i++) {
        const u = i / archSteps;
        const x = -halfGateW * u;
        spandrelPts.push([x, evalArchY(Math.abs(x))]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.014, 0.010, { axis: 'z', bevelSegments: 2 });
    const spandrel = markNamedPart(makeMesh('wall_gothic_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, 0, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // Vaulted Gothic Archivolt Ribs (Front, Mid Soffit, Back)
    const buildArchPoints = (sgn, zPos, rExpand) => {
        const pts = [];
        for (let i = 0; i <= 10; i++) {
            const u = 1 - i / 10;
            const x = sgn * (halfGateW + rExpand) * u;
            const y = evalArchY(halfGateW * u) + rExpand * (1 - u * 0.35);
            pts.push([x, y, zPos]);
        }
        return pts;
    };
    for (const [zTag, zOff, rRib, rExp, matUse] of [
        ['front', L.wallD * 0.5 + 0.012, 0.044, 0.035, matTrim],
        ['mid', 0, 0.036, -0.008, matDarkStone],
        ['back', -(L.wallD * 0.5 + 0.012), 0.044, 0.035, matTrim]
    ]) {
        for (const sgn of [-1, 1]) {
            const ribGeo = makeTaperedTube(buildArchPoints(sgn, zOff, rExp), [rRib * 1.08, rRib, rRib * 0.94], 14, 8, { profile: 'd_trim', normalHint: [0, 0, zOff >= 0 ? 1 : -1] });
            const rib = makeMesh(`vault_arch_rib_${zTag}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matUse);
            animGroup.add(rib);
            ribGeo.dispose();
        }
    }

    // Gothic Hood Molding Dripstone & Keystone + Heraldic Crest Decal
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.12, 0.16], [0.12, 0.16], [0.075, -0.15], [-0.075, -0.15]
    ], L.wallD + 0.084, 0.014, { axis: 'z', cornerRadius: 0.014 }));
    const keystone = markNamedPart(makeMesh('gothic_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archPeakY + 0.04, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const shieldPlaque = markNamedPart(makeMesh('keystone_shield_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.21, 0.036, 0.010, 1, 2.6)), matBrass));
    shieldPlaque.position.set(0, L.archPeakY + 0.05, L.wallD * 0.5 + 0.048);
    animGroup.add(shieldPlaque);
    mountSurfaceDecal('keystone_crest_decal', shieldPlaque, matCrest, [0.145, 0.165], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Top Cornice (strictly 2.000m flatAxes: ['x']) + Recessed Dentil Blocks & Top-Down Crenellation Trim
    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.085, 0.068, 0.008, 1, 2.6));
    const dentilXs = [-0.82, -0.50, -0.18, 0.18, 0.50, 0.82];
    for (let i = 0; i < dentilXs.length; i++) {
        for (const zSgn of [-1, 1]) {
            const dentil = makeMesh(`cornice_corbel_${zSgn > 0 ? 'f' : 'b'}_${i + 1}`, dentilGeo, matTrim);
            dentil.position.set(dentilXs[i], L.wallH - L.corniceH - 0.036, zSgn * (L.wallD * 0.5 + 0.018));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // Top-Down Machicolation Cap Stones (strictly inside |x| <= 0.96m)
    const capSlabGeo = makeRoundedBox(0.46, 0.032, L.wallD + 0.04, 0.008, 1, 2.5);
    for (const [ci, cx] of [[-0.66], [0.0], [0.66]].map((v, idx) => [idx + 1, v[0]])) {
        const cap = makeMesh(`top_cap_stone_${ci}`, capSlabGeo, matStone);
        cap.position.set(cx, L.wallH - 0.008, 0);
        animGroup.add(cap);
    }
    capSlabGeo.dispose();

    // Anti-Tiling Chiseled Ashlar Relief Stones (front & back, well inboard of x = ±0.92m)
    const ashlarSpecs = [
        [-0.81, 0.86, 1], [0.80, 1.18, 1], [-0.79, 1.96, 1], [0.78, 2.26, 1],
        [-0.80, 1.04, -1], [0.81, 1.62, -1], [-0.77, 2.18, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        if (ay < L.wallH - L.corniceH - 0.12) {
            const ash = makeMesh(`ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
            ash.position.set(ax, ay, azSgn * (L.wallD * 0.5 + 0.005));
            ash.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(ash);
        }
    }
    ashlarGeo.dispose();

    // 2. ARTICULATED PORTCULLIS MECHANISM (Prismatic Slide along +Y)
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, 0, 0], {
        role: 'gate_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.portcullisLiftMax] }, defaultOpenRatio: openAmount
    }));
    const portcullisOff = makeOffsetGroup(portcullisPivot, 'portcullis_open_offset', {
        rot: [0, 0, 0], pos: [0, openAmount * L.portcullisLiftMax, 0]
    });

    const grateSpanX = L.gateW - 0.10;
    const barSpacing = grateSpanX / (barCount + 1);
    const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.026, 0.14, 4));
    spikeGeo.rotateX(Math.PI);
    const rivetGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.072, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < barCount; i++) {
        const bx = -grateSpanX * 0.5 + barSpacing * (i + 1);
        const topY = Math.min(L.portcullisTopY, evalArchY(Math.abs(bx)) - 0.06);
        const barH = topY - 0.10;
        const vBar = makeMesh(`portcullis_vbar_${i + 1}`, makeRoundedBox(L.rBar * 2, barH, L.rBar * 2, 0.005, 1, 2.8), matIron);
        vBar.position.set(bx, 0.10 + barH * 0.5, 0);
        portcullisOff.add(vBar);

        const spike = makeMesh(`portcullis_spike_${i + 1}`, bakeConvexEdgeHighlight(spikeGeo), matIron);
        spike.position.set(bx, 0.07, 0);
        portcullisOff.add(spike);
    }

    // Horizontal Crossbars (stepped thicker in Z than vertical bars for zero Z-fighting)
    const hBarYs = [0.24, 0.84, 1.44];
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateSpanX + 0.06, 0.056, L.rBar * 2 + 0.022, 0.006, 1, 2.8));
    for (let hi = 0; hi < hBarYs.length; hi++) {
        const hy = hBarYs[hi];
        const hBar = markNamedPart(makeMesh(`portcullis_hbar_${hi + 1}`, hBarGeo, matIron));
        hBar.position.set(0, hy, 0);
        portcullisOff.add(hBar);

        for (let bi = 0; bi < barCount; bi++) {
            const bx = -grateSpanX * 0.5 + barSpacing * (bi + 1);
            const rivet = makeMesh(`portcullis_rivet_${hi + 1}_${bi + 1}`, rivetGeo, matBrass);
            rivet.position.set(bx, hy, 0);
            portcullisOff.add(rivet);
        }
    }
    hBarGeo.dispose();
    spikeGeo.dispose();
    rivetGeo.dispose();

    // Side Stile Rails & Top Arch Tie-Bar
    const stileGeo = makeRoundedBox(0.044, L.springY - 0.02, 0.058, 0.006, 1, 2.8);
    for (const sgn of [-1, 1]) {
        const stile = makeMesh(`portcullis_stile_${sgn > 0 ? 'l' : 'r'}`, stileGeo, matIron);
        stile.position.set(sgn * (halfGateW - 0.036), 0.10 + (L.springY - 0.02) * 0.5, 0);
        portcullisOff.add(stile);

        // Twin hoist chains rising from top corners into masonry slot
        const chainH = Math.max(0.55, L.wallH - L.corniceH - L.springY + 0.10);
        const chain = makeMesh(`portcullis_hoist_chain_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024, chainH, 0.024, 0.006, 1, 2.5), matBrass);
        chain.position.set(sgn * (halfGateW - 0.16), L.springY + chainH * 0.5 - 0.08, 0);
        portcullisOff.add(chain);
    }
    stileGeo.dispose();

    // 3. BACK-3/4 STORYTELLING: Overhead Timber Winch Drum & Articulated Gatehouse Lever
    const winchY = L.wallH - L.corniceH - 0.18;
    const winchZ = -(L.wallD * 0.5 + 0.085);
    const winchBracketGeo = makeRoundedBox(0.06, 0.18, 0.18, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const wb = makeMesh(`winch_bracket_${sgn > 0 ? 'l' : 'r'}`, winchBracketGeo, matIron);
        wb.position.set(sgn * 0.44, winchY, winchZ + 0.02);
        animGroup.add(wb);
    }
    winchBracketGeo.dispose();

    const winchDrumGeo = makeLatheProfile([
        [0, -0.46], [0.068, -0.46], [0.068, -0.40], [0.052, -0.38],
        [0.052, 0.38], [0.068, 0.40], [0.068, 0.46], [0, 0.46]
    ], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('gate_winch_drum', winchDrumGeo, matWood));
    winchDrum.position.set(0, winchY, winchZ);
    animGroup.add(winchDrum);
    winchDrumGeo.dispose();

    const leverBox = makeMesh('lever_ratchet_box', makeRoundedBox(0.11, 0.22, 0.09, 0.010, 1, 2.6), matIron);
    leverBox.position.set(-0.78, 1.18, -(L.wallD * 0.5 + 0.035));
    animGroup.add(leverBox);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.78, 1.18, -(L.wallD * 0.5 + 0.07)], {
        role: 'gate_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-42, 42] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', {
        rot: [(0.5 - openAmount) * 1.15, 0, 0], pos: [0, 0, 0]
    });
    const leverArm = makeMesh('lever_handle_rod', makeRoundedBox(0.026, 0.34, 0.026, 0.006, 1, 2.6), matIron);
    leverArm.position.set(0, 0.14, -0.02);
    const leverGrip = makeMesh('lever_handle_grip', makeRoundedBox(0.044, 0.11, 0.044, 0.012, 1, 2.6), matWood);
    leverGrip.position.set(0, 0.31, -0.02);
    leverOff.add(leverArm, leverGrip);

    // 4. TERTIARY STRUCTURE KNOB: Twin Gothic Wall Braziers (Front Piers)
    if (hasWallBraziers) {
        const cupGeo = makeLatheProfile([
            [0, 0], [0.032, 0], [0.042, 0.04], [0.088, 0.12],
            [0.098, 0.16], [0.078, 0.16], [0.068, 0.07], [0, 0.05]
        ], 10);
        const rimGeo = new THREE.TorusGeometry(0.092, 0.011, 6, 12);
        rimGeo.rotateX(Math.PI * 0.5);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.78;
            const by = 1.62;
            const bz = L.wallD * 0.5;
            const grp = makeGroup(`wall_brazier_${tag}`);

            const plate = makeMesh(`brazier_plate_${tag}`, makeRoundedBox(0.10, 0.22, 0.032, 0.008, 1, 2.6), matIron);
            plate.position.set(bx, by, bz + 0.006);
            const armGeo = makeTaperedTube([[bx, by - 0.04, bz + 0.01], [bx, by - 0.02, bz + 0.10], [bx, by + 0.05, bz + 0.13]], [0.018, 0.015, 0.014], 8, 6);
            const arm = makeMesh(`brazier_arm_${tag}`, armGeo, matIron);
            armGeo.dispose();

            const cup = markNamedPart(makeMesh(`brazier_cup_${tag}`, cupGeo, matIron));
            cup.position.set(bx, by + 0.03, bz + 0.13);
            const rim = makeMesh(`brazier_brass_rim_${tag}`, rimGeo, matBrass);
            rim.position.set(bx, by + 0.185, bz + 0.13);

            const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(bx, by + 0.22, bz + 0.13);
            flame.scale.set(0.85, 1.35, 0.85);

            grp.add(plate, arm, cup, rim, flame);
            animGroup.add(grp);
        }
        cupGeo.dispose();
        rimGeo.dispose();
        flameGeo.dispose();
    }

    // 5. SOCKETS & ANALYTICAL COLLIDERS (Hollow Walk-Through + Dynamic Portcullis Collider)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5]
    });
    const colHeaderH = L.wallH - L.archPeakY + 0.12;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.wallH - colHeaderH * 0.5, 0],
        halfExtents: [L.gateW * 0.5, colHeaderH * 0.5, L.wallD * 0.5]
    });
    addAutoCollider(portcullisOff, { name: 'col_portcullis_gate', type: 'box', parentNode: portcullisOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}