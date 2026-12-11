// Asset: iron_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Curved forged-iron katana | 5-layer chunky vinyl-chibi anatomy | grip-center locked
// Knobs: rarity, accentColor, bladeLength, tsubaStyle, hasTassel, nightMode, scale

export const meta = {
    id: 'iron_katana',
    name: 'Iron Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'katana', 'sword', 'samurai', 'iron', 'feudal_japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        tsubaStyle: { type: 'select', group: 'structure', default: 'maru_ring', options: ['maru_ring', 'mokko_quatrefoil', 'kaku_square'] },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tamahagane Katana', values: { rarity: 'rare', accentColor: '', bladeLength: 0.86, tsubaStyle: 'maru_ring', hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Iron Wakizashi', values: { rarity: 'common', accentColor: '', bladeLength: 0.66, tsubaStyle: 'kaku_square', hasTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Odachi', values: { rarity: 'epic', accentColor: '', bladeLength: 1.06, tsubaStyle: 'mokko_quatrefoil', hasTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Blade', values: { rarity: 'epic', accentColor: '#FF5A36', bladeLength: 0.90, tsubaStyle: 'mokko_quatrefoil', hasTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ronin Square-Guard', values: { rarity: 'common', accentColor: '#2F6FD6', bladeLength: 0.78, tsubaStyle: 'kaku_square', hasTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['samurai_iron_kabuto', 'iron_wakizashi', 'feudal_katana_stand', 'crimson_lacquer_scabbard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const tsubaStyle = pick(options.tsubaStyle, ['maru_ring', 'mokko_quatrefoil', 'kaku_square'], 'maru_ring');
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, tsubaStyle, hasTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#AEB8C4', iron: '#3A414A', brass: '#B8924A', samegawa: '#DCD6C8', wrap: '#2D3440', glow: '#FF9E2C' },
        rare: { blade: '#C8D3DF', iron: '#323842', brass: '#D4A24C', samegawa: '#ECE4D4', wrap: '#8C2634', glow: '#FF7A2F' },
        epic: { blade: '#BAC6D8', iron: '#262B36', brass: '#D9A74A', samegawa: '#D6D0DE', wrap: '#3B2852', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const wrapHex = resolveHex(accentColor, pal.wrap);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        gripYBot: -0.175 * S,
        gripYTop: 0.125 * S,
        rGrip: 0.022 * S,
        gripOvalZ: 1.28,
        fuchiH: 0.036 * S,
        kashiraH: 0.038 * S,
        seppaH: 0.011 * S,
        tsubaThick: 0.022 * S,
        rTsuba: 0.082 * S,
        habakiH: 0.068 * S,
        habakiW: 0.072 * S,
        habakiThickX: 0.036 * S,
        bladeLen: bladeLength * S,
        bladeBaseW: 0.068 * S,
        bladeTipW: 0.048 * S,
        bladeThickX: 0.024 * S,
        bladeCurveZ: 0.072 * S,
        rRivet: 0.009 * S,
        rPommelRing: 0.018 * S
    });

    const matBlade = makeMat('mat_katana_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_katana_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_katana_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSamegawa = makeMat('mat_katana_samegawa', 'secondary_trim', {
        color: pal.samegawa, roughness: 0.78, metalness: 0.04, microKind: 'scales'
    });
    const matWrap = makeMat('mat_katana_wrap', 'cloth_accent', {
        color: wrapHex, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_katana_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const wCol = rHex(applied.accentColor, p.wrap);
        const gCol = rHex(applied.accentColor, p.glow);
        if (matByName.mat_katana_blade) matByName.mat_katana_blade.color.set(p.blade);
        if (matByName.mat_katana_iron) matByName.mat_katana_iron.color.set(p.iron);
        if (matByName.mat_katana_brass) matByName.mat_katana_brass.color.set(p.brass);
        if (matByName.mat_katana_samegawa) matByName.mat_katana_samegawa.color.set(p.samegawa);
        if (matByName.mat_katana_wrap) matByName.mat_katana_wrap.color.set(wCol);
        if (matByName.mat_katana_ember) {
            matByName.mat_katana_ember.color.set(gCol);
            setDayEmissive(matByName.mat_katana_ember, gCol, 0.24);
            setNightEmissive(matByName.mat_katana_ember, gCol, 1.40);
        }
    });

    // 1. Tsuka (Grip Core, Diamond Tsuka-ito Wrap, Menuki, Fuchi, Kashira)
    const tsukaCoreGeo = makeLatheProfile([
        [0, L.gripYBot],
        [L.rGrip * 1.06, L.gripYBot + 0.012 * S],
        [L.rGrip * 0.96, L.gripYBot + L.gripLen * 0.35],
        [L.rGrip * 0.94, L.gripYBot + L.gripLen * 0.65],
        [L.rGrip * 1.08, L.gripYTop - 0.010 * S],
        [0, L.gripYTop]
    ], 16, [1.0, 1.0, L.gripOvalZ]);
    const tsukaCore = markNamedPart(makeMesh('katana_tsuka_core', tsukaCoreGeo, matSamegawa));
    animGroup.add(tsukaCore);
    tsukaCoreGeo.dispose();

    const evalGripRadius = (_y, t) => L.rGrip * (0.98 + 0.08 * Math.abs(t - 0.5) * 2);
    const wrapA = makeMesh(
        'katana_tsuka_wrap_a',
        wrapRibbonOnSurface(evalGripRadius, L.gripYBot + 0.022 * S, L.gripYTop - 0.022 * S, {
            turns: 5.5, samples: 64, thickness: 0.0055 * S, width: 0.016 * S, embed: 0.001 * S, startDeg: 0, profile: 'strap'
        }),
        matWrap
    );
    wrapA.scale.set(1.0, 1.0, L.gripOvalZ);
    animGroup.add(wrapA);

    const wrapB = makeMesh(
        'katana_tsuka_wrap_b',
        wrapRibbonOnSurface(evalGripRadius, L.gripYBot + 0.022 * S, L.gripYTop - 0.022 * S, {
            turns: -5.5, samples: 64, thickness: 0.0055 * S, width: 0.016 * S, embed: 0.001 * S, startDeg: 180, profile: 'strap'
        }),
        matWrap
    );
    wrapB.scale.set(1.0, 1.0, L.gripOvalZ);
    animGroup.add(wrapB);

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.032 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    for (const [idx, sx] of [-1, 1].entries()) {
        const menuki = makeMesh(`katana_menuki_${sx > 0 ? 'l' : 'r'}`, menukiGeo, matBrass);
        menuki.position.set(sx * (L.rGrip * 1.08), (idx === 0 ? -0.025 : 0.022) * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const fuchiY = L.gripYTop + L.fuchiH * 0.35;
    const fuchiGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rGrip * 2.55, L.fuchiH, L.rGrip * L.gripOvalZ * 2.55, 0.009 * S, 2, 2.5
    ));
    const fuchi = markNamedPart(makeMesh('katana_fuchi_collar', fuchiGeo, matIron));
    fuchi.position.set(0, fuchiY, 0);
    animGroup.add(fuchi);
    fuchiGeo.dispose();

    const fuchiTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rGrip * 2.70, 0.010 * S, L.rGrip * L.gripOvalZ * 2.70, 0.004 * S, 2, 2.4
    ));
    const fuchiTrim = makeMesh('katana_fuchi_trim', fuchiTrimGeo, matBrass);
    fuchiTrim.position.set(0, fuchiY + L.fuchiH * 0.30, 0);
    animGroup.add(fuchiTrim);
    fuchiTrimGeo.dispose();

    const kashiraY = L.gripYBot - L.kashiraH * 0.32;
    const kashiraGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rGrip * 2.50, L.kashiraH, L.rGrip * L.gripOvalZ * 2.52, 0.011 * S, 2, 2.5
    ));
    const kashira = markNamedPart(makeMesh('katana_kashira_pommel', kashiraGeo, matIron));
    kashira.position.set(0, kashiraY, 0);
    animGroup.add(kashira);
    kashiraGeo.dispose();

    const kashiraStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rGrip * 1.45, 0.014 * S, L.rGrip * L.gripOvalZ * 1.55, 0.005 * S, 2, 2.4
    ));
    const kashiraStud = makeMesh('katana_kashira_cap', kashiraStudGeo, matBrass);
    kashiraStud.position.set(0, kashiraY - L.kashiraH * 0.44, 0);
    animGroup.add(kashiraStud);
    kashiraStudGeo.dispose();

    const eyeletGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const eyelet = makeMesh(`katana_shitodome_${sx > 0 ? 'l' : 'r'}`, eyeletGeo, matBrass);
        eyelet.position.set(sx * (L.rGrip * 1.24), kashiraY - 0.003 * S, 0);
        animGroup.add(eyelet);
    }
    eyeletGeo.dispose();

    // 2. Seppa Washers & Selectable Oversized Iron Tsuba Guard
    const seppaBotY = fuchiY + L.fuchiH * 0.50 + L.seppaH * 0.35;
    const tsubaY = seppaBotY + L.seppaH * 0.50 + L.tsubaThick * 0.48;
    const seppaTopY = tsubaY + L.tsubaThick * 0.50 + L.seppaH * 0.35;

    const seppaGeo = makeLatheProfile([
        [0, -L.seppaH * 0.5],
        [L.rGrip * 1.65, -L.seppaH * 0.5],
        [L.rGrip * 1.72, 0],
        [L.rGrip * 1.65, L.seppaH * 0.5],
        [0, L.seppaH * 0.5]
    ], 16, [1.0, 1.0, 1.32]);
    const seppaBot = makeMesh('katana_seppa_lower', seppaGeo, matBrass);
    seppaBot.position.set(0, seppaBotY, 0);
    animGroup.add(seppaBot);
    const seppaTop = makeMesh('katana_seppa_upper', seppaGeo, matBrass);
    seppaTop.position.set(0, seppaTopY, 0);
    animGroup.add(seppaTop);
    seppaGeo.dispose();

    const tsubaPts = [];
    if (tsubaStyle === 'maru_ring') {
        const segs = 20;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            tsubaPts.push([Math.cos(a) * L.rTsuba * 0.90, Math.sin(a) * L.rTsuba * 1.10]);
        }
    } else if (tsubaStyle === 'mokko_quatrefoil') {
        const segs = 28;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const lobe = 1.0 + 0.14 * Math.cos(4 * a + Math.PI * 0.25);
            tsubaPts.push([Math.cos(a) * L.rTsuba * 0.94 * lobe, Math.sin(a) * L.rTsuba * 1.12 * lobe]);
        }
    } else {
        const rx = L.rTsuba * 0.84;
        const rz = L.rTsuba * 1.04;
        const c = L.rTsuba * 0.26;
        tsubaPts.push(
            [-rx + c, -rz], [rx - c, -rz], [rx, -rz + c], [rx, rz - c],
            [rx - c, rz], [-rx + c, rz], [-rx, rz - c], [-rx, -rz + c]
        );
    }
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThick, 0.005 * S, {
        axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);
    const tsuba = markNamedPart(makeMesh('katana_tsuba_guard', tsubaGeo, matIron));
    tsuba.position.set(0, tsubaY, 0);
    animGroup.add(tsuba);
    tsubaGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    if (tsubaStyle === 'maru_ring') {
        const rimGeo = new THREE.TorusGeometry(L.rTsuba * 0.88, 0.0085 * S, 8, 22);
        rimGeo.rotateX(Math.PI * 0.5);
        rimGeo.scale(1.0, 1.0, 1.20);
        const rim = makeMesh('katana_tsuba_mimi_rim', rimGeo, matBrass);
        rim.position.set(0, tsubaY, 0);
        animGroup.add(rim);
        rimGeo.dispose();

        const hitsuGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.tsubaThick * 1.18, 0.044 * S, 0.005 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const hitsu = makeMesh(`katana_tsuba_hitsu_${sx > 0 ? 'l' : 'r'}`, hitsuGeo, matBrass);
            hitsu.position.set(sx * (L.rTsuba * 0.54), tsubaY, 0);
            animGroup.add(hitsu);
        }
        hitsuGeo.dispose();
    } else if (tsubaStyle === 'mokko_quatrefoil') {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`katana_tsuba_lobe_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                stud.position.set(sx * L.rTsuba * 0.56, tsubaY + L.tsubaThick * 0.42, sz * L.rTsuba * 0.66);
                animGroup.add(stud);
            }
        }
        const collarRingGeo = new THREE.TorusGeometry(L.rTsuba * 0.52, 0.007 * S, 8, 18);
        collarRingGeo.rotateX(Math.PI * 0.5);
        collarRingGeo.scale(0.95, 1.0, 1.18);
        const collarRing = makeMesh('katana_tsuba_mokko_ring', collarRingGeo, matBrass);
        collarRing.position.set(0, tsubaY + L.tsubaThick * 0.24, 0);
        animGroup.add(collarRing);
        collarRingGeo.dispose();
    } else {
        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.tsubaThick * 1.24, 0.024 * S, 0.005 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const brk = makeMesh(`katana_tsuba_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
                brk.position.set(sx * L.rTsuba * 0.68, tsubaY, sz * L.rTsuba * 0.84);
                animGroup.add(brk);
            }
        }
        cornerGeo.dispose();
    }

    for (const sz of [-1, 1]) {
        const riv = makeMesh(`katana_tsuba_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(0, tsubaY + L.tsubaThick * 0.44, sz * L.rTsuba * 0.72);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 3. Forge-Ember Spirit Seal Core Pivot (Front Tsuba Medallion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, tsubaY, L.rTsuba * 1.02], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.030 * S, 0.022 * S, 0.008 * S, 2, 2.5));
    const bezel = makeMesh('katana_core_bezel', bezelGeo, matBrass);
    bezel.position.set(0, tsubaY, L.rTsuba * 0.96);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('katana_spirit_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    // 4. Sculpted Brass Habaki Blade Collar + Clan Kamon Decals
    const habakiYBot = seppaTopY + L.seppaH * 0.30;
    const habakiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.habakiW * 0.50, 0],
        [L.habakiW * 0.52, 0],
        [L.habakiW * 0.46, L.habakiH],
        [-L.habakiW * 0.46, L.habakiH]
    ], L.habakiThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const habaki = markNamedPart(makeMesh('katana_habaki_collar', habakiGeo, matBrass));
    habaki.position.set(0, habakiYBot, 0);
    animGroup.add(habaki);
    habakiGeo.dispose();

    const habakiBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.habakiThickX * 1.14, 0.014 * S, L.habakiW * 1.04, 0.004 * S, 2, 2.4
    ));
    const habakiBand = makeMesh('katana_habaki_band', habakiBandGeo, matIron);
    habakiBand.position.set(0, habakiYBot + L.habakiH * 0.22, 0);
    animGroup.add(habakiBand);
    habakiBandGeo.dispose();

    const kamonMat = makeCanvasDecal('mat_katana_kamon', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * r * 0.44;
            const py = cy + Math.sin(ang) * r * 0.44;
            ctx2d.beginPath();
            ctx2d.arc(px, py, r * 0.24, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });

    mountSurfaceDecal('katana_habaki_kamon_l', habaki, kamonMat, [0.036 * S, 0.036 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.010 * S], parent: animGroup
    });
    mountSurfaceDecal('katana_habaki_kamon_r', habaki, kamonMat, [0.036 * S, 0.036 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.010 * S], parent: animGroup
    });

    // 5. Curved Iron Katana Blade (Nagasa, Forged Spine, Bo-hi Fuller, Yokote, Forge Ember)
    const bladeYBase = habakiYBot + L.habakiH - 0.014 * S;
    const evalSoriZ = (t) => -L.bladeCurveZ * (t * t);
    const evalHalfW = (t) => (L.bladeBaseW * (1 - t) + L.bladeTipW * t) * 0.5;

    const bladeSegs = 12;
    const bladeOutline = [];
    for (let i = 0; i <= bladeSegs; i++) {
        const t = (i / bladeSegs) * 0.88;
        const y = t * L.bladeLen;
        const z = evalSoriZ(t) + evalHalfW(t);
        bladeOutline.push([z, y]);
    }
    const kissakiTipZ = evalSoriZ(1.0) - evalHalfW(1.0) * 0.65;
    const kissakiTipY = L.bladeLen;
    bladeOutline.push([evalSoriZ(0.95) + evalHalfW(0.95) * 0.42, 0.955 * L.bladeLen]);
    bladeOutline.push([kissakiTipZ, kissakiTipY]);
    for (let i = bladeSegs; i >= 0; i--) {
        const t = (i / bladeSegs) * 0.90;
        const y = t * L.bladeLen;
        const z = evalSoriZ(t) - evalHalfW(t);
        bladeOutline.push([z, y]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeOutline, L.bladeThickX, 0.0055 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('katana_nagasa_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeYBase, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [];
    const spineRadii = [];
    for (let i = 0; i <= 10; i++) {
        const t = (i / 10) * 0.92;
        spinePts.push([0, bladeYBase + t * L.bladeLen, evalSoriZ(t) - evalHalfW(t) * 0.72]);
        spineRadii.push((0.0155 - 0.0045 * t) * S);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, spineRadii, 20, 8, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1]
    }), 0.12);
    const spineMesh = markNamedPart(makeMesh('katana_forged_spine', spineGeo, matIron));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerPts = [];
        const fullerRadii = [];
        for (let i = 0; i <= 8; i++) {
            const t = 0.04 + (i / 8) * 0.72;
            fullerPts.push([sx * (L.bladeThickX * 0.48), bladeYBase + t * L.bladeLen, evalSoriZ(t) - evalHalfW(t) * 0.22]);
            fullerRadii.push((0.0058 - 0.0018 * (i / 8)) * S);
        }
        const fullerGeo = makeTaperedTube(fullerPts, fullerRadii, 16, 6, {
            profile: 'd_trim', aspect: 0.65, normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`katana_bohi_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matIron));
        fullerGeo.dispose();

        const emberPts = [];
        const emberRadii = [];
        for (let i = 0; i <= 6; i++) {
            const t = 0.05 + (i / 6) * 0.46;
            const wave = Math.sin(i * 1.8) * 0.004 * S;
            emberPts.push([sx * (L.bladeThickX * 0.46), bladeYBase + t * L.bladeLen, evalSoriZ(t) + evalHalfW(t) * 0.28 + wave]);
            emberRadii.push((0.0042 - 0.0015 * (i / 6)) * S);
        }
        const emberGeo = makeTaperedTube(emberPts, emberRadii, 14, 6, {
            profile: 'ribbon', aspect: 0.45, normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`katana_hamon_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matEmber, false));
        emberGeo.dispose();

        const yokoteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.010 * S, evalHalfW(0.86) * 1.55, 0.0025 * S, 2, 2.3));
        const yokote = makeMesh(`katana_yokote_ridge_${sx > 0 ? 'l' : 'r'}`, yokoteGeo, matBrass);
        yokote.position.set(sx * (L.bladeThickX * 0.44), bladeYBase + 0.875 * L.bladeLen, evalSoriZ(0.875));
        yokote.rotation.x = 0.22;
        animGroup.add(yokote);
        yokoteGeo.dispose();
    }

    // 6. Optional Pommel Ring & Skinned Sageo Tassel
    if (hasTassel) {
        const ringY = kashiraY - L.kashiraH * 0.56;
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.0052 * S, 8, 14);
        const pommelRing = markNamedPart(makeMesh('katana_pommel_ring', ringGeo, matBrass));
        pommelRing.position.set(0, ringY, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, -0.016 * S], [0.012 * S, -0.008 * S], [0.014 * S, 0], [0.010 * S, 0.012 * S], [0, 0.016 * S]
        ], 12);
        const knot = makeMesh('katana_sageo_knot', knotGeo, matBrass);
        knot.position.set(0, ringY - L.rPommelRing - 0.006 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - L.rPommelRing - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('katana_sageo_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.012 * S], [0.012 * S, -0.138 * S, -0.022 * S]
        ], [0.014 * S, 0.020 * S, 0.008 * S], matWrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeYBase + kissakiTipY, kissakiTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}