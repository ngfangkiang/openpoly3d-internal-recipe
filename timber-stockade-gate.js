// Asset: timber_stockade_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m timber palisade fortification gate with hinged double leaves, iron hardware, and selectable crown styles.
export const meta = {
    id: 'timber_stockade_gate',
    name: 'Timber Stockade Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'defensive_barrier'],
    sceneTags: ['stockade', 'palisade', 'timber', 'gate', 'fence', 'fortification', 'medieval', 'frontier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_oak', options: ['frontier_oak', 'charred_pine', 'mossy_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'watch_lintel', options: ['watch_lintel', 'sharpened_spikes', 'iron_capped'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Frontier Watch Gate',
            values: { colorway: 'frontier_oak', accentColor: '', wallHeight: 2.6, topTrimStyle: 'watch_lintel', hasLanternPost: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Spiked Palisade',
            values: { colorway: 'frontier_oak', accentColor: '', wallHeight: 2.2, topTrimStyle: 'sharpened_spikes', hasLanternPost: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Fort Gate',
            values: { colorway: 'charred_pine', accentColor: '', wallHeight: 3.0, topTrimStyle: 'watch_lintel', hasLanternPost: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Iron-Capped Night Watch',
            values: { colorway: 'charred_pine', accentColor: '#FF9E2C', wallHeight: 2.6, topTrimStyle: 'iron_capped', hasLanternPost: true, openAmount: 0.35, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cedar Outpost',
            values: { colorway: 'mossy_cedar', accentColor: '#56E39F', wallHeight: 2.8, topTrimStyle: 'sharpened_spikes', hasLanternPost: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['timber_stockade_wall', 'timber_stockade_corner', 'frontier_watchtower_post', 'iron_camp_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFlaredRoof, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'charred_pine', 'mossy_cedar'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
    const topTrimStyle = pick(options.topTrimStyle, ['watch_lintel', 'sharpened_spikes', 'iron_capped'], 'watch_lintel');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternPost, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frontier_oak: {
            wood: '#9A693E', woodDark: '#6A4424', roof: '#5B3A22', stone: '#767D87',
            iron: '#383F48', brass: '#D4A24C', rope: '#C8A878', crestBg: '#8B2E36', flame: '#FF9E2C'
        },
        charred_pine: {
            wood: '#5A4537', woodDark: '#3E2E24', roof: '#342A24', stone: '#5F6670',
            iron: '#2C313A', brass: '#C79642', rope: '#A6906F', crestBg: '#2F4D7A', flame: '#FF9E2C'
        },
        mossy_cedar: {
            wood: '#7A6143', woodDark: '#4D4735', roof: '#3E573D', stone: '#647269',
            iron: '#333B3F', brass: '#CFA452', rope: '#B5A177', crestBg: '#326A48', flame: '#56E39F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        plinthH: 0.24,
        flankW: 0.42,
        gateClearW: 1.13,
        gateH: wallHeight - 0.52,
        leafW: 0.535,
        leafThick: 0.068,
        rOuterLog: 0.086,
        rGatePost: 0.104,
        outerLogX: 0.90,
        gatePostX: 0.67,
        hingeX: 0.545,
        hingeZ: 0.04,
        thresholdH: 0.06,
        aoMaxY: wallHeight + 0.32
    });

    const matWood = makeMat('mat_stockade_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'bark', aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_stockade_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_stockade_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.78, metalness: 0.02,
        microKind: 'roof_tiles', aoYRange: [0, L.aoMaxY]
    });
    const matStone = makeMat('mat_stockade_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.aoMaxY]
    });
    const matRope = makeMat('mat_stockade_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_stockade_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stockade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E9F6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_stockade_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.40, cy + r * 0.24);
        ctx.lineTo(cx, cy + r * 0.06);
        ctx.lineTo(cx - r * 0.40, cy + r * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.46, cy + r * 0.44);
        ctx.lineTo(cx + r * 0.46, cy + r * 0.44);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.08 });

    const signDecalMat = makeCanvasDecal('mat_stockade_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2F1B';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OUTPOST GATE', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stockade_wood) matByName.mat_stockade_wood.color.set(p.wood);
        if (matByName.mat_stockade_wood_dark) matByName.mat_stockade_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stockade_roof) matByName.mat_stockade_roof.color.set(p.roof);
        if (matByName.mat_stockade_stone) matByName.mat_stockade_stone.color.set(p.stone);
        if (matByName.mat_stockade_iron) matByName.mat_stockade_iron.color.set(p.iron);
        if (matByName.mat_stockade_brass) matByName.mat_stockade_brass.color.set(p.brass);
        if (matByName.mat_stockade_rope) matByName.mat_stockade_rope.color.set(p.rope);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.65);
        }
    });

    const buildLogGeo = (radius, height, isSpiked) => {
        const pts = [[0, 0], [radius * 1.07, 0], [radius * 1.04, 0.16], [radius, 0.45], [radius * 0.96, height - (isSpiked ? 0.24 : 0.05)]];
        if (isSpiked) {
            pts.push([radius * 0.52, height - 0.10], [0.014, height], [0, height]);
        } else {
            pts.push([radius * 0.86, height], [0, height]);
        }
        return makeLatheProfile(pts, 12, null, 38);
    };

    const isSpikedTop = topTrimStyle === 'sharpened_spikes';
    const outerLogH = isSpikedTop ? L.wallH : L.wallH - 0.10;
    const gatePostH = topTrimStyle === 'watch_lintel' ? L.wallH - 0.06 : (isSpikedTop ? L.wallH + 0.18 : L.wallH + 0.06);

    const footingGeo = makeRoundedBox(L.flankW, L.plinthH, L.wallD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const tieBeamGeo = makeRoundedBox(0.33, 0.105, 0.095, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const bandGeo = new THREE.TorusGeometry(L.rGatePost + 0.008, 0.013, 6, 14);
    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.018, 6);
    const rearStakeGeo = buildLogGeo(0.056, 0.48, true);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const footing = markNamedPart(makeMesh(`stockade_footing_${tag}`, footingGeo, matStone));
        footing.position.set(sgn * (L.wallW * 0.5 - L.flankW * 0.5), L.plinthH * 0.5, 0);
        animGroup.add(footing);

        const outerGeo = buildLogGeo(L.rOuterLog, outerLogH - L.plinthH * 0.5, isSpikedTop);
        const outerLog = markNamedPart(makeMesh(`palisade_outer_log_${tag}`, outerGeo, matWood));
        outerLog.position.set(sgn * L.outerLogX, L.plinthH * 0.5, 0);
        outerLog.rotation.set((rand() - 0.5) * 0.035, rand() * Math.PI * 2, (rand() - 0.5) * 0.025);
        animGroup.add(outerLog);
        outerGeo.dispose();

        const postGeo = buildLogGeo(L.rGatePost, gatePostH - L.plinthH * 0.5, isSpikedTop);
        const gatePost = markNamedPart(makeMesh(`stockade_gate_post_${tag}`, postGeo, matWoodDark));
        gatePost.position.set(sgn * L.gatePostX, L.plinthH * 0.5, 0);
        animGroup.add(gatePost);
        postGeo.dispose();

        for (const [bi, by] of [[1, 0.68], [2, L.gateH - 0.24]]) {
            const tieRear = makeMesh(`tie_beam_rear_${tag}_${bi}`, tieBeamGeo, matWoodDark);
            tieRear.position.set(sgn * 0.835, by, -0.105);
            animGroup.add(tieRear);

            const tieFront = makeMesh(`tie_beam_front_${tag}_${bi}`, tieBeamGeo, matWoodDark);
            tieFront.position.set(sgn * 0.835, by, 0.105);
            animGroup.add(tieFront);

            const band = makeMesh(`post_iron_band_${tag}_${bi}`, bandGeo, matIron);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(sgn * L.gatePostX, by + 0.09, 0);
            animGroup.add(band);
        }

        const rearStake = makeMesh(`rear_anchor_stake_${tag}`, rearStakeGeo, matWoodDark);
        rearStake.position.set(sgn * L.gatePostX, 0, -0.38);
        rearStake.rotation.x = 0.18;
        animGroup.add(rearStake);

        makeStrutBetween(
            `rear_buttress_brace_${tag}`,
            [sgn * L.gatePostX, Math.min(1.48, L.gateH * 0.72), -0.06],
            [sgn * L.gatePostX, 0.14, -0.35],
            [0.044, 0.052], matWood, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );

        const rearBaseStone = makeMesh(`rear_anchor_stone_${tag}`, makeRoundedBox(0.20, 0.12, 0.20, 0.018, 1, 2.4), matStone);
        rearBaseStone.position.set(sgn * L.gatePostX, 0.06, -0.36);
        animGroup.add(rearBaseStone);
    }
    footingGeo.dispose();
    tieBeamGeo.dispose();
    bandGeo.dispose();
    rearStakeGeo.dispose();

    const threshold = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.gateClearW + 0.01, L.thresholdH, 0.26, 0.012, 1, 2.5), matStone));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.11, 8);
    const ringGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 12);
    const leafStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.78, 0.064, L.leafThick + 0.024, 0.008, 1, 2.7));
    const ledgerGeo = makeRoundedBox(L.leafW - 0.024, 0.092, 0.036, 0.008, 1, 2.5);

    const doorHosts = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dirX = -sgn;
        const pivotName = `door_${side}_pivot`;
        const openRad = sgn * openAmount * 1.48;
        const limitsY = sgn > 0 ? [0, 105] : [-105, 0];

        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, L.hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openRad, 0] });
        doorHosts[side] = doorOff;

        const plankCount = 4;
        const plankW = (L.leafW - 0.012) / plankCount;
        const leafBotY = L.thresholdH + 0.02;
        const leafSpanH = L.gateH - leafBotY;

        for (let i = 0; i < plankCount; i++) {
            const archLift = (i === 1 || i === 2) ? 0.05 : (i === 3 ? 0.08 : 0.0);
            const pH = leafSpanH + archLift;
            const pMat = i % 2 === 0 ? matWood : matWoodDark;
            const pGeo = makeRoundedBox(plankW - 0.006, pH, L.leafThick, 0.010, 2, 2.5);
            const plank = makeMesh(`gate_${side}_plank_${i + 1}`, pGeo, pMat);
            const px = dirX * (0.006 + plankW * (i + 0.5));
            plank.position.set(px, leafBotY + pH * 0.5, 0);
            doorOff.add(plank);
            pGeo.dispose();
        }

        const ledgerYs = [leafBotY + 0.30, leafBotY + leafSpanH - 0.34];
        for (let li = 0; li < ledgerYs.length; li++) {
            const ly = ledgerYs[li];
            const ledgerBack = makeMesh(`gate_${side}_ledger_back_${li + 1}`, ledgerGeo, matWoodDark);
            ledgerBack.position.set(dirX * (L.leafW * 0.5), ly, -(L.leafThick * 0.5 + 0.014));
            doorOff.add(ledgerBack);

            const strap = makeMesh(`gate_${side}_strap_${li + 1}`, leafStrapGeo, matIron);
            strap.position.set(dirX * (L.leafW * 0.41), ly, 0);
            doorOff.add(strap);

            const knuckle = makeMesh(`gate_${side}_knuckle_${li + 1}`, hingeKnuckleGeo, matIron);
            knuckle.position.set(0, ly, 0.016);
            doorOff.add(knuckle);

            for (const rxFrac of [0.22, 0.54, 0.74]) {
                const rv = makeMesh(`gate_${side}_rivet_${li + 1}_${Math.round(rxFrac * 100)}`, rivetGeo, matBrass);
                rv.rotation.x = Math.PI * 0.5;
                rv.position.set(dirX * (L.leafW * rxFrac), ly, L.leafThick * 0.5 + 0.016);
                doorOff.add(rv);
            }
        }

        makeStrutBetween(
            `gate_${side}_z_brace`,
            [dirX * 0.06, ledgerYs[0] + 0.04, -(L.leafThick * 0.5 + 0.018)],
            [dirX * (L.leafW - 0.06), ledgerYs[1] - 0.04, -(L.leafThick * 0.5 + 0.018)],
            [0.026, 0.026], matWoodDark, { embed: 0.018, radialSeg: 6, parent: doorOff }
        );

        const escutcheon = makeMesh(`gate_${side}_escutcheon`, makeRoundedBox(0.064, 0.14, 0.016, 0.006, 1, 2.6), matIron);
        escutcheon.position.set(dirX * (L.leafW - 0.085), leafBotY + leafSpanH * 0.48, L.leafThick * 0.5 + 0.008);
        doorOff.add(escutcheon);

        const pullRing = makeMesh(`gate_${side}_pull_ring`, ringGeo, matBrass);
        pullRing.position.set(dirX * (L.leafW - 0.085), leafBotY + leafSpanH * 0.48 - 0.036, L.leafThick * 0.5 + 0.028);
        doorOff.add(pullRing);

        const latchBracket = makeMesh(`gate_${side}_latch_bracket`, makeRoundedBox(0.055, 0.085, 0.055, 0.008, 1, 2.6), matIron);
        latchBracket.position.set(dirX * (L.leafW - 0.11), leafBotY + leafSpanH * 0.52, -(L.leafThick * 0.5 + 0.036));
        doorOff.add(latchBracket);

        if (side === 'r') {
            const shieldGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.024, 16);
            shieldGeo.rotateX(Math.PI * 0.5);
            const shieldPlaque = markNamedPart(makeMesh('gate_crest_shield', shieldGeo, matWoodDark));
            shieldPlaque.position.set(dirX * (L.leafW * 0.50), leafBotY + leafSpanH * 0.64, L.leafThick * 0.5 + 0.016);
            doorOff.add(shieldPlaque);
            shieldGeo.dispose();

            mountSurfaceDecal('gate_crest_decal', shieldPlaque, crestDecalMat, [0.25, 0.25], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005, parent: doorOff
            });
        }
    }
    hingeKnuckleGeo.dispose();
    ringGeo.dispose();
    leafStrapGeo.dispose();
    ledgerGeo.dispose();

    if (topTrimStyle === 'watch_lintel') {
        const lintelY = L.wallH - 0.14;
        const lintelBeam = markNamedPart(makeMesh('gate_lintel_beam', makeRoundedBox(1.76, 0.20, 0.24, 0.016, 2, 2.5), matWoodDark));
        lintelBeam.position.set(0, lintelY, 0);
        animGroup.add(lintelBeam);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `lintel_knee_brace_${tag}`,
                [sgn * (L.gatePostX - 0.06), lintelY - 0.44, 0],
                [sgn * (L.gatePostX - 0.36), lintelY - 0.06, 0],
                [0.040, 0.040], matWood, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            const bracketPlate = makeMesh(`lintel_iron_strap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.265, 0.008, 1, 2.7)), matIron);
            bracketPlate.position.set(sgn * L.gatePostX, lintelY, 0);
            animGroup.add(bracketPlate);
        }

        const roofGeo = makeFlaredRoof(1.88, 0.28, 0.58, 0.055, 0.04, { ridgeAxis: 'x' });
        const roofHood = markNamedPart(makeMesh('gate_watch_roof', roofGeo, matRoof));
        roofHood.position.set(0, lintelY + 0.10, 0);
        animGroup.add(roofHood);
        roofGeo.dispose();

        const ridgeBeam = makeMesh('gate_roof_ridge', makeRoundedBox(1.92, 0.068, 0.078, 0.012, 1, 2.5), matWoodDark);
        ridgeBeam.position.set(0, lintelY + 0.39, 0);
        animGroup.add(ridgeBeam);

        const signPlaque = markNamedPart(makeMesh('gate_sign_plaque', makeRoundedBox(0.76, 0.17, 0.032, 0.008, 1, 2.5), matWoodDark));
        signPlaque.position.set(0, lintelY, 0.136);
        animGroup.add(signPlaque);

        mountSurfaceDecal('gate_sign_decal', signPlaque, signDecalMat, [0.70, 0.14], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
        });
    } else if (topTrimStyle === 'sharpened_spikes') {
        const spikeGeo = buildLogGeo(0.036, 0.46, true);
        const ropeGeo = new THREE.TorusGeometry(L.rOuterLog + 0.012, 0.015, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [si, sy] of [[1, L.wallH - 0.52], [2, L.wallH - 0.88]]) {
                const cheveaux = makeMesh(`defensive_spike_${tag}_${si}`, spikeGeo, matWood);
                cheveaux.position.set(sgn * L.outerLogX, sy, 0.04);
                cheveaux.rotation.set(1.02, 0, sgn * -0.06);
                animGroup.add(cheveaux);

                const lashing = makeMesh(`spike_rope_lashing_${tag}_${si}`, ropeGeo, matRope);
                lashing.rotation.x = Math.PI * 0.5;
                lashing.position.set(sgn * L.outerLogX, sy, 0);
                animGroup.add(lashing);
            }
        }
        spikeGeo.dispose();
        ropeGeo.dispose();
    } else {
        const capPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.072, 0.24, 0.014, 1, 2.7));
        const capOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.060, 0.18, 0.012, 1, 2.7));
        const finialGeo = makeFaceted(new THREE.ConeGeometry(0.048, 0.13, 6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postCap = makeMesh(`iron_post_cap_${tag}`, capPostGeo, matIron);
            postCap.position.set(sgn * L.gatePostX, gatePostH + 0.01, 0);
            animGroup.add(postCap);

            const finial = makeMesh(`iron_post_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(sgn * L.gatePostX, gatePostH + 0.105, 0);
            animGroup.add(finial);

            const outerCap = makeMesh(`iron_outer_cap_${tag}`, capOuterGeo, matIron);
            outerCap.position.set(sgn * L.outerLogX, outerLogH + 0.01, 0);
            animGroup.add(outerCap);
        }
        capPostGeo.dispose();
        capOuterGeo.dispose();
        finialGeo.dispose();

        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.68, 0.0], [0.68, 0.0], [0.68, 0.20], [0.34, 0.30], [-0.34, 0.30], [-0.68, 0.20]],
            0.16, 0.012, { axis: 'z', cornerRadius: 0.014 }
        ));
        const ironArch = markNamedPart(makeMesh('gate_iron_transom_arch', archGeo, matIron));
        ironArch.position.set(0, L.wallH - 0.28, 0);
        animGroup.add(ironArch);
        archGeo.dispose();

        const toothGeo = makeFaceted(new THREE.ConeGeometry(0.024, 0.14, 5));
        toothGeo.rotateX(Math.PI);
        for (let ti = -2; ti <= 2; ti++) {
            const tooth = makeMesh(`portcullis_tooth_${ti + 3}`, toothGeo, matIron);
            tooth.position.set(ti * 0.20, L.wallH - 0.33, 0);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    if (hasLanternPost) {
        const lBaseY = Math.min(L.gateH - 0.06, L.wallH - 0.56);
        const lPostX = L.gatePostX;

        const craneWallPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.075, 0.26, 0.032, 0.008, 1, 2.6), matIron);
        craneWallPlate.position.set(lPostX, lBaseY, L.rGatePost + 0.006);
        animGroup.add(craneWallPlate);

        makeStrutBetween(
            'lantern_crane_arm',
            [lPostX, lBaseY + 0.09, L.rGatePost],
            [lPostX, lBaseY + 0.12, L.rGatePost + 0.26],
            [0.014, 0.012], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_crane_strut',
            [lPostX, lBaseY - 0.09, L.rGatePost],
            [lPostX, lBaseY + 0.10, L.rGatePost + 0.20],
            [0.011, 0.011], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const lanZ = L.rGatePost + 0.24;
        const lanY = lBaseY - 0.05;
        const lanCapGeo = makeLatheProfile([[0, 0], [0.092, 0], [0.062, 0.055], [0.024, 0.088], [0, 0.105]], 6, null, 25);
        const lanCap = markNamedPart(makeMesh('guard_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lPostX, lanY + 0.085, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.082, 0.042], [0, 0.042]], 6, null, 25);
        const lanBase = makeMesh('guard_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lPostX, lanY - 0.125, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = new THREE.CylinderGeometry(0.068, 0.056, 0.17, 6);
        const lanGlass = makeMesh('guard_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lPostX, lanY, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const lanFlame = markNamedPart(makeMesh('guard_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
        lanFlame.position.set(lPostX, lanY - 0.01, lanZ);
        animGroup.add(lanFlame);

        const ropeHookRing = makeMesh('asymmetric_rope_ring', new THREE.TorusGeometry(0.052, 0.012, 6, 12), matBrass);
        ropeHookRing.position.set(-L.gatePostX, lBaseY - 0.14, L.rGatePost + 0.036);
        animGroup.add(ropeHookRing);
    }

    rivetGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.thresholdH, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.gatePostX, 1.52, L.rGatePost + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_flank_l', type: 'box', parentNode: animGroup, center: [0.79, L.wallH * 0.5, 0], halfExtents: [0.21, L.wallH * 0.5, 0.18], layer: 'architecture' });
    addCollider({ name: 'col_flank_r', type: 'box', parentNode: animGroup, center: [-0.79, L.wallH * 0.5, 0], halfExtents: [0.21, L.wallH * 0.5, 0.18], layer: 'architecture' });
    addAutoCollider(doorHosts.l, { name: 'col_door_l', type: 'box', parentNode: doorHosts.l, layer: 'mechanism' });
    addAutoCollider(doorHosts.r, { name: 'col_door_r', type: 'box', parentNode: doorHosts.r, layer: 'mechanism' });
    if (topTrimStyle !== 'sharpened_spikes') {
        addCollider({ name: 'col_lintel', type: 'box', parentNode: animGroup, center: [0, L.wallH - 0.10, 0], halfExtents: [0.88, 0.16, 0.22], layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}