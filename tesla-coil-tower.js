// Asset: tesla_coil_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi octagonal armored Tesla coil defense tower with 360° rotary spire, tiered copper induction rings, counter-rotating emitter gyro, and asymmetric capacitor/transformer banks.

export const meta = {
    id: 'tesla_coil_tower',
    name: 'Tesla Coil Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_rotary', 'energy_discharge', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'tesla_coil', 'tower_defense', 'electric', 'turret', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'volt_cobalt', options: ['volt_cobalt', 'copper_forge', 'obsidian_arc'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTiers: { type: 'select', group: 'structure', default: '3', options: ['2', '3', '4'] },
        towerHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.4, step: 0.5 },
        hasCapacitorBanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volt Cobalt Spire', values: { colorway: 'volt_cobalt', accentColor: '', coilTiers: '3', towerHeight: 5.4, hasCapacitorBanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Coil', values: { colorway: 'copper_forge', accentColor: '', coilTiers: '2', towerHeight: 4.4, hasCapacitorBanks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Arc Citadel', values: { colorway: 'obsidian_arc', accentColor: '', coilTiers: '4', towerHeight: 6.4, hasCapacitorBanks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Arc', values: { colorway: 'volt_cobalt', accentColor: '#00E5FF', coilTiers: '4', towerHeight: 5.4, hasCapacitorBanks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Stripped Relay', values: { colorway: 'copper_forge', accentColor: '#FF9E2C', coilTiers: '2', towerHeight: 5.9, hasCapacitorBanks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arc_capacitor_pylon', 'clockwork_cannon_turret', 'defense_barricade_gate', 'voltage_repair_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeLightningBoltGeo, makeShockwaveRingGeo, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['volt_cobalt', 'copper_forge', 'obsidian_arc'], 'volt_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTiers = pick(String(options.coilTiers ?? '3'), ['2', '3', '4'], '3');
    const coilTierCount = parseInt(coilTiers, 10);
    const towerHeight = clamp(options.towerHeight, 4.4, 6.4, 5.4);
    const hasCapacitorBanks = options.hasCapacitorBanks !== undefined ? Boolean(options.hasCapacitorBanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTiers, towerHeight, hasCapacitorBanks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        volt_cobalt: { hull: '#2F5FA8', ceramic: '#E8EEF5', stone: '#6E7785', iron: '#38404B', copper: '#D48A46', chrome: '#C4D0DC', glow: '#00E5FF' },
        copper_forge: { hull: '#8C3B32', ceramic: '#F2E7D5', stone: '#767068', iron: '#3B3634', copper: '#DF9B4A', chrome: '#D4C7B4', glow: '#FF9E2C' },
        obsidian_arc: { hull: '#384152', ceramic: '#DCE3EC', stone: '#5B626E', iron: '#2B303A', copper: '#C98A4B', chrome: '#B8C6D6', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.volt_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = towerHeight * S;
    const plinthH = 0.28 * S;
    const plinth2H = 0.22 * S;
    const plinth2BotY = plinthH - 0.015 * S;
    const plinthTopY = plinth2BotY + plinth2H;
    const shaftBotY = plinthTopY - 0.02 * S;
    const shaftH = towerH * 0.33;
    const shaftTopY = shaftBotY + shaftH;
    const slewH = 0.26 * S;
    const slewBotY = shaftTopY - 0.02 * S;
    const yawPivotY = slewBotY + slewH;
    const deckH = 0.24 * S;
    const rCrownMajor = 0.62 * S;
    const rCrownTube = 0.21 * S;
    const spireH = Math.max(1.65 * S, towerH - yawPivotY - deckH - rCrownTube * 2.1);

    const L = strictLayout({
        S, towerH, coilTierCount, hasCapacitorBanks: hasCapacitorBanks ? 1 : 0,
        rPlinth: 1.72 * S, plinthH,
        rPlinth2: 1.44 * S, plinth2H, plinth2BotY, plinthTopY,
        shaftW: 1.62 * S, shaftD: 1.62 * S, shaftH, shaftBotY, shaftTopY, shaftTaper: 0.84,
        slewH, slewBotY, yawPivotY,
        rDeck: 0.96 * S, deckH,
        spireH, rCoreBase: 0.36 * S, rCoreTop: 0.24 * S,
        rCrownMajor, rCrownTube,
        crownLocalY: deckH + spireH + rCrownTube * 0.58,
        ringLocalY: deckH + spireH * 0.56,
        rGyroRing: 0.92 * S,
        rCap: 0.22 * S, capH: 0.82 * S
    });

    const matStone = makeMat('mat_tesla_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matHull = makeMat('mat_tesla_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matCeramic = makeMat('mat_tesla_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.34, metalness: 0.06 });
    const matIron = makeMat('mat_tesla_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matCopper = makeMat('mat_tesla_copper', 'metal_hardware', { color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matChrome = makeMat('mat_tesla_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', { color: '#A8E4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false });
    const matCoreGlow = makeMat('mat_tesla_arc_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 1.8, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.volt_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_stone) matByName.mat_tesla_stone.color.set(p.stone);
        if (matByName.mat_tesla_hull) matByName.mat_tesla_hull.color.set(p.hull);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_iron) matByName.mat_tesla_iron.color.set(p.iron);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_chrome) matByName.mat_tesla_chrome.color.set(p.chrome);
        if (matByName.mat_tesla_arc_core) {
            matByName.mat_tesla_arc_core.color.set(g);
            setDayEmissive(matByName.mat_tesla_arc_core, g, 0.48);
            setNightEmissive(matByName.mat_tesla_arc_core, g, 1.65);
        }
    });

    const makeOctPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthBase = markNamedPart(makeMesh('tesla_plinth_base', makeBeveledExtrude(makeOctPts(L.rPlinth), L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier2 = markNamedPart(makeMesh('tesla_plinth_tier2', makeBeveledExtrude(makeOctPts(L.rPlinth2), L.plinth2H, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }), matIron));
    plinthTier2.position.set(0, L.plinth2BotY + L.plinth2H * 0.5, 0);
    animGroup.add(plinthTier2);

    const pedestalShaft = markNamedPart(makeMesh('tesla_pedestal_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper)), matHull));
    pedestalShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(pedestalShaft);

    const buttressPts = [[-0.22 * S, 0], [0.24 * S, 0], [0.24 * S, 0.22 * S], [0.02 * S, L.shaftH * 0.68], [-0.22 * S, L.shaftH * 0.72]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.26 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const boltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.045 * S], [0.038 * S, 0.065 * S], [0, 0.065 * S]], 6);
    const buttressDist = L.shaftW * 0.49;
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi + 0.5) * Math.PI * 0.5;
        const bMesh = makeMesh(`tesla_buttress_${bi + 1}`, buttressGeo, matIron);
        bMesh.position.set(Math.sin(ang) * buttressDist, L.plinthTopY - 0.02 * S, Math.cos(ang) * buttressDist);
        bMesh.rotation.y = ang;
        animGroup.add(bMesh);
        const bolt = makeMesh(`tesla_anchor_bolt_${bi + 1}`, boltGeo, matCopper);
        bolt.position.set(Math.sin(ang) * (buttressDist + 0.16 * S), L.plinthTopY - 0.01 * S, Math.cos(ang) * (buttressDist + 0.16 * S));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const hatchH = 0.88 * S, hatchW = 0.78 * S, hatchD = 0.22 * S;
    const hatchY = L.shaftBotY + hatchH * 0.5 + 0.14 * S;
    const hatchBotFrac = (hatchY - hatchH * 0.5 - L.shaftBotY) / L.shaftH;
    const zShaftAtHatchBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * hatchBotFrac);
    const frontHatch = markNamedPart(makeMesh('tesla_front_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, 0.09 * S, 0.02 * S, { upAxis: '+z' }), matIron));
    frontHatch.position.set(0, hatchY, zShaftAtHatchBot + hatchD * 0.5 - 0.02 * S);
    animGroup.add(frontHatch);

    const hatchHandle = makeMesh('tesla_hatch_handle', makeRoundedBox(0.32 * S, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.5), matCopper);
    hatchHandle.position.set(0, hatchY - hatchH * 0.34, zShaftAtHatchBot + hatchD + 0.01 * S);
    animGroup.add(hatchHandle);

    const voltPlaqueMat = makeCanvasDecal('mat_tesla_volt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D48A46';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFB703';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, h * 0.14);
        ctx2d.lineTo(w * 0.30, h * 0.52);
        ctx2d.lineTo(w * 0.48, h * 0.52);
        ctx2d.lineTo(w * 0.40, h * 0.84);
        ctx2d.lineTo(w * 0.70, h * 0.44);
        ctx2d.lineTo(w * 0.52, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-9000', w * 0.5, h * 0.93, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, transparent: false });
    mountSurfaceDecal('tesla_hatch_plaque', frontHatch, voltPlaqueMat, [0.54 * S, 0.62 * S], { face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    const rearVent = markNamedPart(makeMesh('tesla_rear_vent', makeRecessedPanel(0.84 * S, 0.82 * S, 0.20 * S, 0.08 * S, 0.08 * S, 0.018 * S, { upAxis: '-z' }), matIron));
    rearVent.position.set(0, hatchY + 0.04 * S, -(zShaftAtHatchBot + 0.08 * S));
    animGroup.add(rearVent);

    const finGeo = makeRoundedBox(0.64 * S, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.4);
    for (let fi = 0; fi < 3; fi++) {
        const fin = makeMesh(`tesla_rear_fin_${fi + 1}`, finGeo, matCopper);
        fin.position.set(0, hatchY - 0.14 * S + fi * 0.18 * S, -(zShaftAtHatchBot + 0.12 * S));
        fin.rotation.x = 0.35;
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cableGeo = makeTaperedTube([
            [sgn * 0.26 * S, hatchY - 0.26 * S, -(zShaftAtHatchBot + 0.04 * S)],
            [sgn * 0.36 * S, L.plinthTopY + 0.22 * S, -(zShaftAtHatchBot + 0.26 * S)],
            [sgn * 0.34 * S, L.plinthTopY - 0.03 * S, -(zShaftAtHatchBot + 0.22 * S)]
        ], [0.042 * S, 0.042 * S, 0.046 * S], 10, 8);
        animGroup.add(makeMesh(`tesla_ground_cable_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matCopper));
    }

    if (hasCapacitorBanks) {
        const cradleL = markNamedPart(makeMesh('tesla_cap_cradle_l', makeRoundedBox(0.46 * S, 0.14 * S, 0.84 * S, 0.03 * S, 2, 2.5), matIron));
        cradleL.position.set(L.shaftW * 0.5 + 0.20 * S, L.plinthTopY + 0.05 * S, 0);
        animGroup.add(cradleL);

        const capGeo = makeLatheProfile([
            [0, 0], [L.rCap * 0.96, 0], [L.rCap, 0.06 * S], [L.rCap, L.capH * 0.32],
            [L.rCap * 0.88, L.capH * 0.36], [L.rCap, L.capH * 0.40], [L.rCap, L.capH * 0.68],
            [L.rCap * 0.88, L.capH * 0.72], [L.rCap, L.capH * 0.76], [L.rCap * 0.94, L.capH * 0.92],
            [L.rCap * 0.55, L.capH], [0, L.capH]
        ], lodSeg(14, 10));
        const capTipGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.09 * S, 0.08 * S], [0.04 * S, 0.14 * S], [0, 0.14 * S]], 10);
        for (const [ci, dz] of [[-0.22 * S], [0.22 * S]].entries()) {
            const cap = makeMesh(`tesla_capacitor_l_${ci + 1}`, capGeo, matCeramic);
            cap.position.set(L.shaftW * 0.5 + 0.20 * S, L.plinthTopY + 0.09 * S, dz);
            const tip = makeMesh(`tesla_cap_tip_l_${ci + 1}`, capTipGeo, matCopper);
            tip.position.set(L.shaftW * 0.5 + 0.20 * S, L.plinthTopY + 0.09 * S + L.capH - 0.01 * S, dz);
            animGroup.add(cap, tip);
            const busGeo = makeTaperedTube([
                [L.shaftW * 0.5 + 0.20 * S, L.plinthTopY + 0.18 * S + L.capH, dz],
                [L.shaftW * 0.5 + 0.10 * S, L.plinthTopY + 0.34 * S + L.capH, dz * 0.75],
                [L.shaftW * 0.42, L.plinthTopY + 0.30 * S + L.capH, dz * 0.6]
            ], 0.032 * S, 8, 8);
            animGroup.add(makeMesh(`tesla_cap_busbar_${ci + 1}`, busGeo, matCopper));
        }
        capGeo.dispose();
        capTipGeo.dispose();

        const txW = 0.44 * S, txH = 0.78 * S, txD = 0.64 * S;
        const txX = -(L.shaftW * 0.5 + txW * 0.46);
        const txY = L.plinthTopY + txH * 0.5 - 0.01 * S;
        const sideTx = markNamedPart(makeMesh('tesla_side_transformer', bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.05 * S, 2, 2.45)), matIron));
        sideTx.position.set(txX, txY, -0.06 * S);
        animGroup.add(sideTx);

        const bushGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.075 * S, 0.05 * S], [0.05 * S, 0.10 * S], [0.07 * S, 0.14 * S], [0.045 * S, 0.20 * S], [0, 0.20 * S]], 10);
        for (const [bi, bz] of [-0.18 * S, 0.06 * S].entries()) {
            const bush = makeMesh(`tesla_tx_bushing_${bi + 1}`, bushGeo, matCeramic);
            bush.position.set(txX, L.plinthTopY + txH - 0.02 * S, bz);
            animGroup.add(bush);
            makeStrutBetween(`tesla_tx_lead_${bi + 1}`, [txX, L.plinthTopY + txH + 0.16 * S, bz], [-(L.shaftW * 0.42), L.plinthTopY + txH + 0.24 * S, bz], 0.024 * S, matCopper, { parent: animGroup, embed: 0.02 * S });
        }
        bushGeo.dispose();

        const gaugeBezel = makeMesh('tesla_gauge_bezel', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.055 * S], [0.14 * S, 0.065 * S], [0, 0.065 * S]], 16), matCopper);
        gaugeBezel.position.set(txX - txW * 0.5 - 0.01 * S, txY + 0.06 * S, -0.06 * S);
        gaugeBezel.rotation.z = Math.PI * 0.5;
        animGroup.add(gaugeBezel);

        const gaugeDialMat = makeCanvasDecal('mat_tesla_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#38404B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2B303A';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });
        mountSurfaceDecal('tesla_gauge_face', gaugeBezel, gaugeDialMat, [0.25 * S, 0.25 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const slewRing = markNamedPart(makeMesh('tesla_slew_ring', makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.86 * S, 0.06 * S], [0.76 * S, 0.10 * S],
        [0.76 * S, 0.18 * S], [0.84 * S, 0.22 * S], [0.82 * S, L.slewH], [0, L.slewH]
    ], lodSeg(20, 14)), matIron));
    slewRing.position.set(0, L.slewBotY, 0);
    animGroup.add(slewRing);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh('tesla_turret_deck', makeLatheProfile([
        [0, -0.02 * S], [L.rDeck * 0.94, -0.02 * S], [L.rDeck, 0.05 * S],
        [L.rDeck, L.deckH * 0.72], [L.rDeck * 0.88, L.deckH], [0, L.deckH]
    ], lodSeg(20, 14)), matHull));
    turretYawPivot.add(turretDeck);

    const rivetGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.03 * S], [0.025 * S, 0.05 * S], [0, 0.05 * S]], 8);
    for (let ri = 0; ri < 8; ri++) {
        const ra = ri * (Math.PI * 0.25);
        const rv = makeMesh(`tesla_deck_rivet_${ri + 1}`, rivetGeo, matCopper);
        rv.position.set(Math.sin(ra) * L.rDeck * 0.82, L.deckH - 0.01 * S, Math.cos(ra) * L.rDeck * 0.82);
        turretYawPivot.add(rv);
    }
    rivetGeo.dispose();

    const counterweight = markNamedPart(makeMesh('tesla_turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.34 * S, 0.42 * S, 0.06 * S, 2, 2.45)), matIron));
    counterweight.position.set(0, L.deckH + 0.14 * S, -(L.rDeck * 0.72));
    turretYawPivot.add(counterweight);

    const rearBeacon = makeMesh('tesla_rear_beacon', makeSmoothBlob(0.08 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.2 }), matCoreGlow, false);
    rearBeacon.position.set(0, L.deckH + 0.33 * S, -(L.rDeck * 0.74));
    turretYawPivot.add(rearBeacon);

    const coreProfile = [[0, L.deckH - 0.03 * S], [L.rCoreBase * 1.32, L.deckH - 0.03 * S], [L.rCoreBase * 1.24, L.deckH + 0.14 * S]];
    const ribSteps = 9;
    for (let k = 0; k <= ribSteps; k++) {
        const t = k / ribSteps;
        const y = L.deckH + 0.16 * S + t * (L.spireH - 0.20 * S);
        const rBaseAtT = L.rCoreBase + (L.rCoreTop - L.rCoreBase) * t;
        const rWave = (k % 2 === 0) ? rBaseAtT * 1.08 : rBaseAtT * 0.84;
        coreProfile.push([rWave, y]);
    }
    coreProfile.push([L.rCoreTop * 1.25, L.deckH + L.spireH + 0.04 * S], [0, L.deckH + L.spireH + 0.04 * S]);
    const spireCore = markNamedPart(makeMesh('tesla_spire_core', makeLatheProfile(coreProfile, lodSeg(18, 12)), matCeramic));
    turretYawPivot.add(spireCore);

    const primaryHelixGeo = wrapRibbonOnSurface(
        (y, t) => (L.rCoreBase + (L.rCoreTop - L.rCoreBase) * (t * 0.38)) * 1.18,
        L.deckH + 0.14 * S,
        L.deckH + L.spireH * 0.36,
        { turns: 3.5, samples: 48, thickness: 0.048 * S, width: 0.056 * S, embed: 0.01 * S, profile: 'round' }
    );
    const primaryHelix = markNamedPart(makeMesh('tesla_primary_winding', primaryHelixGeo, matCopper));
    turretYawPivot.add(primaryHelix);

    const ringStepY = (L.spireH * 0.62) / Math.max(1, coilTierCount);
    for (let ti = 0; ti < coilTierCount; ti++) {
        const frac = coilTierCount === 1 ? 0.5 : ti / (coilTierCount - 1);
        const tierY = L.deckH + L.spireH * 0.24 + ti * ringStepY;
        const rCoil = (0.78 - frac * 0.20) * S;
        const rTube = (0.085 - frac * 0.012) * S;
        const ringGeo = new THREE.TorusGeometry(rCoil, rTube, 10, lodSeg(24, 16));
        ringGeo.rotateX(Math.PI * 0.5);
        const coilRing = markNamedPart(makeMesh(`tesla_coil_ring_${ti + 1}`, ringGeo, matCopper));
        coilRing.position.set(0, tierY, 0);
        turretYawPivot.add(coilRing);

        for (let si = 0; si < 3; si++) {
            const sa = (si * Math.PI * 2) / 3 + ti * 0.4;
            makeStrutBetween(
                `tesla_ring_strut_${ti + 1}_${si + 1}`,
                [Math.sin(sa) * (L.rCoreBase * 0.72), tierY, Math.cos(sa) * (L.rCoreBase * 0.72)],
                [Math.sin(sa) * (rCoil - rTube * 0.4), tierY, Math.cos(sa) * (rCoil - rTube * 0.4)],
                0.032 * S, matIron, { parent: turretYawPivot, embed: 0.025 * S }
            );
        }
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.ringLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const gyroRingGeo = new THREE.TorusGeometry(L.rGyroRing, 0.048 * S, 8, lodSeg(24, 16));
    gyroRingGeo.rotateX(Math.PI * 0.5);
    const gyroRing = markNamedPart(makeMesh('tesla_gyro_ring', gyroRingGeo, matIron));
    ringOuterPivot.add(gyroRing);

    const prongGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.16 * S], [0.042 * S, 0.34 * S], [0.058 * S, 0.42 * S], [0, 0.46 * S]], 10);
    const prongOrbGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.04 });
    const emitterTipPts = [];
    for (let pi = 0; pi < 3; pi++) {
        const pa = (pi * Math.PI * 2) / 3;
        const px = Math.sin(pa) * L.rGyroRing;
        const pz = Math.cos(pa) * L.rGyroRing;
        makeStrutBetween(`tesla_gyro_spoke_${pi + 1}`, [Math.sin(pa) * (L.rCoreTop * 0.8), 0, Math.cos(pa) * (L.rCoreTop * 0.8)], [px, 0, pz], 0.03 * S, matIron, { parent: ringOuterPivot, embed: 0.025 * S });
        const prong = makeMesh(`tesla_emitter_prong_${pi + 1}`, prongGeo, matCopper);
        prong.position.set(px, -0.04 * S, pz);
        prong.rotation.z = -Math.sin(pa) * 0.18;
        prong.rotation.x = Math.cos(pa) * 0.18;
        const pOrb = makeMesh(`tesla_emitter_orb_${pi + 1}`, prongOrbGeo, matCoreGlow, false);
        pOrb.position.set(px * 0.94, 0.42 * S, pz * 0.94);
        ringOuterPivot.add(prong, pOrb);
        emitterTipPts.push([px * 0.94, L.ringLocalY + 0.42 * S, pz * 0.94]);
    }
    prongGeo.dispose();
    prongOrbGeo.dispose();

    const arcHaloGeo = makeShockwaveRingGeo(L.rGyroRing * 0.84, L.rGyroRing * 1.04, 0.05 * S, { radialSeg: 24, waveCount: 6, waveAmp: 0.015 * S });
    const arcHalo = makeMesh('tesla_field_halo', arcHaloGeo, matGlass, false);
    arcHalo.userData.allowFloat = true;
    ringOuterPivot.add(arcHalo);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.crownLocalY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.85 }
    }));

    const crownToroidGeo = new THREE.TorusGeometry(L.rCrownMajor, L.rCrownTube, 12, lodSeg(28, 18));
    crownToroidGeo.rotateX(Math.PI * 0.5);
    const crownToroid = markNamedPart(makeMesh('tesla_crown_toroid', crownToroidGeo, matChrome));
    corePivot.add(crownToroid);

    const crownCap = markNamedPart(makeMesh('tesla_crown_hub', makeLatheProfile([
        [0, -L.rCrownTube * 1.1], [L.rCoreTop * 1.18, -L.rCrownTube * 1.1], [L.rCrownMajor * 0.72, -0.05 * S],
        [L.rCrownMajor * 0.72, 0.08 * S], [L.rCrownMajor * 0.44, L.rCrownTube * 0.72], [0, L.rCrownTube * 0.78]
    ], lodSeg(18, 12)), matIron));
    corePivot.add(crownCap);

    const plasmaOrb = markNamedPart(makeMesh('tesla_plasma_orb', makeSmoothBlob(0.24 * S, { wSeg: 14, hSeg: 10, amp: 0.06, scaleY: 1.08 }), matCoreGlow, false));
    plasmaOrb.position.set(0, L.rCrownTube * 0.88, 0);
    corePivot.add(plasmaOrb);

    for (let li = 0; li < 3; li++) {
        const la = (li * Math.PI * 2) / 3 + 0.35;
        const boltGeo = makeLightningBoltGeo(
            [Math.sin(la) * (L.rCrownMajor * 0.92), -0.02 * S, Math.cos(la) * (L.rCrownMajor * 0.92)],
            [Math.sin(la) * 0.14 * S, L.rCrownTube * 0.88, Math.cos(la) * 0.14 * S],
            { segments: 6, jaggedness: 0.08 * S, radius: 0.018 * S, branches: 1, seed: 101 + li * 17 }
        );
        const boltMesh = makeMesh(`tesla_crown_arc_${li + 1}`, boltGeo, matCoreGlow, false);
        boltMesh.userData.allowFloat = true;
        corePivot.add(boltMesh);
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.deckH + 0.24 * S, L.rDeck * 0.74], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));

    const trunnionHousing = makeMesh('tesla_projector_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.42 * S, 0.06 * S, 2, 2.45)), matIron);
    trunnionHousing.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(trunnionHousing);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.24 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.18 * S, 0] }
    }));

    const barrelCore = markNamedPart(makeMesh('tesla_projector_barrel', makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.15 * S, 0.14 * S], [0.11 * S, 0.20 * S],
        [0.13 * S, 0.32 * S], [0.09 * S, 0.44 * S], [0.06 * S, 0.62 * S], [0, 0.64 * S]
    ], lodSeg(14, 10)), matCeramic));
    barrelCore.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelCore);

    for (const sgn of [-1, 1]) {
        const fork = makeMesh(`tesla_director_fork_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * 0.15 * S, 0, 0.02 * S],
            [sgn * 0.19 * S, 0, 0.36 * S],
            [sgn * 0.11 * S, 0, 0.68 * S]
        ], [0.036 * S, 0.030 * S, 0.022 * S], 10, 8), matCopper);
        recoilPivot.add(fork);
    }

    const muzzleOrb = makeMesh('tesla_muzzle_emitter', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matCoreGlow, false);
    muzzleOrb.position.set(0, 0, 0.68 * S);
    recoilPivot.add(muzzleOrb);

    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.74 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, L.rCrownTube * 1.15, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', corePivot, [0, L.rCrownTube * 1.35, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', animGroup, [0, L.plinthTopY + 0.36 * S, -(zShaftAtHatchBot + 0.18 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthTier2], { name: 'col_tesla_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pedestalShaft, { name: 'col_tesla_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretDeck, spireCore, crownToroid], { name: 'col_tesla_spire', type: 'capsule', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}