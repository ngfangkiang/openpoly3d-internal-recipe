// Asset: miniature_army_tokens | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tactical tabletop wargame miniature army token set in a recessed velvet-lined wooden tray.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Archetype: loot_pickup

export const meta = {
    id: 'miniature_army_tokens',
    name: 'Miniature Army Tokens',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_token_set'],
    sceneTags: ['boardgame', 'tabletop', 'miniature', 'army', 'tokens', 'strategy', 'wargame', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        factionColorway: { type: 'select', group: 'style', default: 'crimson_empire', options: ['crimson_empire', 'azure_alliance', 'emerald_rangers', 'obsidian_legion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        unitTier: { type: 'select', group: 'structure', default: 'battalion', options: ['skirmish', 'battalion', 'grand_army'] },
        hasCommandBanner: { type: 'boolean', group: 'structure', default: true },
        trayHeight: { type: 'number', group: 'proportion', default: 0.048, min: 0.036, max: 0.064, step: 0.004 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Battalion', values: { factionColorway: 'crimson_empire', accentColor: '', unitTier: 'battalion', hasCommandBanner: true, trayHeight: 0.048, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ranger Skirmish Kit', values: { factionColorway: 'emerald_rangers', accentColor: '', unitTier: 'skirmish', hasCommandBanner: false, trayHeight: 0.036, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Azure Grand Army', values: { factionColorway: 'azure_alliance', accentColor: '', unitTier: 'grand_army', hasCommandBanner: true, trayHeight: 0.062, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Obsidian Night Watch', values: { factionColorway: 'obsidian_legion', accentColor: '#00E5FF', unitTier: 'battalion', hasCommandBanner: true, trayHeight: 0.052, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bannerless Vanguard', values: { factionColorway: 'azure_alliance', accentColor: '#FF9E2C', unitTier: 'grand_army', hasCommandBanner: false, trayHeight: 0.044, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_dice_tray', 'hex_strategy_board', 'fantasy_card_deck', 'tactical_command_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRecessedPanel, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const factionColorway = pick(options.factionColorway, ['crimson_empire', 'azure_alliance', 'emerald_rangers', 'obsidian_legion'], 'crimson_empire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const unitTier = pick(options.unitTier, ['skirmish', 'battalion', 'grand_army'], 'battalion');
    const hasCommandBanner = options.hasCommandBanner !== undefined ? Boolean(options.hasCommandBanner) : true;
    const trayHeight = clamp(options.trayHeight, 0.036, 0.064, 0.048);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ factionColorway, accentColor, unitTier, hasCommandBanner, trayHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: unitTier === 'grand_army' ? 'legendary' : unitTier === 'battalion' ? 'epic' : 'rare'
    });

    const PALETTES = {
        crimson_empire: { primary: '#C93B4B', velvet: '#4A1E28', wood: '#845530', brass: '#D4A24C', steel: '#95A2B0', gem: '#FF9E2C', label: 'CRIMSON CORPS' },
        azure_alliance: { primary: '#2F6FD6', velvet: '#1D2C4D', wood: '#7A5233', brass: '#D9AE54', steel: '#A8B5C4', gem: '#00E5FF', label: 'AZURE GUARD' },
        emerald_rangers: { primary: '#3B8C5A', velvet: '#1D3B2A', wood: '#6F4A2A', brass: '#CFA04A', steel: '#8B97A4', gem: '#5EF2A0', label: 'RANGER HOST' },
        obsidian_legion: { primary: '#5B4B7A', velvet: '#241F33', wood: '#4E3828', brass: '#C49448', steel: '#6E7784', gem: '#FF3B6B', label: 'OBSIDIAN LEGION' }
    };
    const pal = PALETTES[factionColorway] || PALETTES.crimson_empire;
    const gemHex = resolveHex(accentColor, pal.gem);

    const tierW = unitTier === 'skirmish' ? 0.36 : unitTier === 'grand_army' ? 0.58 : 0.44;
    const tierD = unitTier === 'skirmish' ? 0.30 : unitTier === 'grand_army' ? 0.36 : 0.34;
    const wallBorder = 0.026 * S;
    const trayH = trayHeight * S;
    const recessD = trayH * 0.56;
    const linerH = 0.006 * S;

    const L = strictLayout({
        S,
        trayW: tierW * S,
        trayD: tierD * S,
        trayH,
        wallBorder,
        recessD,
        innerW: tierW * S - 2 * wallBorder,
        innerD: tierD * S - 2 * wallBorder,
        floorY: trayH - recessD,
        linerH,
        cavityTopY: trayH - recessD + linerH,
        rCmd: (unitTier === 'grand_army' ? 0.056 : 0.054) * S,
        rInf: (unitTier === 'grand_army' ? 0.038 : 0.040) * S,
        rArt: 0.044 * S,
        rCoin: 0.038 * S
    });

    const matWood = makeMat('mat_tray_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_token_primary', 'primary_surface', { color: pal.primary, roughness: 0.38, metalness: 0.06, aoMode: 'warm' });
    const matIvory = makeMat('mat_token_ivory', 'secondary_trim', { color: '#EFE4CE', roughness: 0.46, metalness: 0.03, aoMode: 'warm' });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_steel_armor', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBanner = makeMat('mat_banner_cloth', 'cloth_accent', { color: pal.primary, roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_command_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_decal_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#E6BD68';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.35, transparent: true });

    const matOrderDecal = makeCanvasDecal('mat_decal_order_disk', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = pal.primary;
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#E6BD68';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#FFF2CC';
        ctx.stroke();
        ctx.fillStyle = '#FFF2CC';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.56 : r * 0.24;
            const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.34, metalness: 0.28, transparent: true, clipCircle: true });

    const matCardDecal = makeCanvasDecal('mat_decal_stat_card', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5ECD8';
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.primary;
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT ORDER', w * 0.5, 40, w - 44);
        ctx.fillStyle = '#2E2620';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ATK 4  DEF 3', w * 0.5, h * 0.54, w - 44);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('MOV 2  CMD +1', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 192, roughness: 0.76, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.factionColorway] || PALETTES.crimson_empire;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_token_primary) matByName.mat_token_primary.color.set(p.primary);
        if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.primary);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_steel_armor) matByName.mat_steel_armor.color.set(p.steel);
        if (matByName.mat_command_gem) {
            matByName.mat_command_gem.color.set(g);
            setDayEmissive(matByName.mat_command_gem, g, 0.35);
            setNightEmissive(matByName.mat_command_gem, g, 1.45);
        }
    });

    // 1. Primary Recessed Wooden Tray & Velvet Liner
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallBorder, L.recessD, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('army_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, L.linerH, L.innerD - 0.008 * S, 0.002 * S, 1, 2.2);
    const linerMesh = markNamedPart(makeMesh('army_tray_velvet_liner', linerGeo, matVelvet));
    linerMesh.position.set(0, L.floorY + L.linerH * 0.5, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    // Brass corner guards, rivets, front nameplate, and rear clasps (4-view polish)
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.trayH + 0.004 * S, 0.030 * S, 0.004 * S, 1, 2.4));
    const studGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const cornerSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const corner = makeMesh(`tray_corner_bracket_${i + 1}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.trayW * 0.5 - 0.011 * S), L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.011 * S));
        animGroup.add(corner);
        const stud = makeMesh(`tray_corner_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.010 * S));
        animGroup.add(stud);
    }
    cornerGeo.dispose();
    studGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, Math.min(L.trayH * 0.62, 0.028 * S), 0.009 * S, 0.0025 * S, 1, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.trayH * 0.5, L.trayD * 0.5 + 0.002 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('tray_front_plaque_decal', plaqueMesh, matPlaqueDecal, [0.106 * S, Math.min(L.trayH * 0.50, 0.022 * S)], {
        face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH * 0.52, 0.010 * S, 0.003 * S, 1, 2.4));
    for (const [hi, hx] of [[-0.28, 1], [0.28, 2]]) {
        const hinge = makeMesh(`tray_rear_hinge_${hx}`, hingeGeo, matBrass);
        hinge.position.set(hi * L.trayW, L.trayH * 0.5, -L.trayD * 0.5 - 0.002 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    // Shared helper closures inside buildAsset
    const baseY = L.cavityTopY - 0.002 * S;

    const buildTokenPlinth = (prefix, cx, cz, rBase, plinthH, primaryMat) => {
        const g = makeGroup(`${prefix}_group`);
        g.position.set(cx, baseY, cz);
        const bodyGeo = makeLatheProfile([
            [0, 0], [rBase, 0], [rBase * 0.96, plinthH * 0.55],
            [rBase * 0.84, plinthH], [0, plinthH]
        ], 18);
        g.add(makeMesh(`${prefix}_plinth`, bodyGeo, primaryMat));
        bodyGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBase * 0.93, plinthH * 0.14], [rBase * 1.03, plinthH * 0.18],
            [rBase * 1.01, plinthH * 0.54], [rBase * 0.91, plinthH * 0.58]
        ], 18));
        g.add(makeMesh(`${prefix}_rim`, rimGeo, matBrass));
        rimGeo.dispose();
        animGroup.add(g);
        return g;
    };

    const buildInfantryToken = (idx, cx, cz, rToken, yawJitter) => {
        const plinthH = 0.016 * S;
        const g = buildTokenPlinth(`infantry_${idx}`, cx, cz, rToken, plinthH, matPrimary);
        g.rotation.y = yawJitter;

        // Sculpted chibi armored bust
        const torsoGeo = makeLatheProfile([
            [0, plinthH - 0.002 * S], [rToken * 0.54, plinthH - 0.002 * S],
            [rToken * 0.62, plinthH + 0.022 * S], [rToken * 0.44, plinthH + 0.044 * S], [0, plinthH + 0.046 * S]
        ], 14);
        g.add(makeMesh(`infantry_${idx}_torso`, torsoGeo, matSteel));
        torsoGeo.dispose();

        // Dome helmet + brow rim
        const helmGeo = makeLatheProfile([
            [0, plinthH + 0.042 * S], [rToken * 0.46, plinthH + 0.042 * S],
            [rToken * 0.50, plinthH + 0.062 * S], [rToken * 0.36, plinthH + 0.082 * S], [0, plinthH + 0.088 * S]
        ], 14);
        g.add(makeMesh(`infantry_${idx}_helm`, helmGeo, matSteel));
        helmGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.018 * S, rToken * 0.72, 0.0025 * S, 1, 2.3));
        const crest = makeMesh(`infantry_${idx}_crest`, crestGeo, matPrimary);
        crest.position.set(0, plinthH + 0.086 * S, 0);
        g.add(crest);
        crestGeo.dispose();

        // Heater shield on front-left
        const shieldPts = [
            [-0.016 * S, 0.022 * S], [0.016 * S, 0.022 * S],
            [0.015 * S, -0.004 * S], [0, -0.024 * S], [-0.015 * S, -0.004 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.007 * S, 0.002 * S, { cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const shield = makeMesh(`infantry_${idx}_shield`, shieldGeo, matPrimary);
        shield.position.set(rToken * 0.34, plinthH + 0.032 * S, rToken * 0.36);
        shield.rotation.y = 0.38;
        g.add(shield);
        shieldGeo.dispose();

        // Upright brass pike/spear on right
        const spearGeo = makeTaperedTube([
            [-rToken * 0.42, plinthH - 0.001 * S, 0.004 * S],
            [-rToken * 0.44, plinthH + 0.098 * S, 0.008 * S]
        ], [0.0038 * S, 0.0026 * S], 6, 6);
        g.add(makeMesh(`infantry_${idx}_spear`, spearGeo, matBrass));
        spearGeo.dispose();

        const tipGeo = makeFaceted(makeLatheProfile([
            [0, plinthH + 0.094 * S], [0.0065 * S, plinthH + 0.104 * S], [0, plinthH + 0.122 * S]
        ], 6));
        g.add(makeMesh(`infantry_${idx}_spear_tip`, tipGeo, matSteel));
        tipGeo.dispose();
    };

    const buildArtilleryToken = (cx, cz, rToken) => {
        const plinthH = 0.016 * S;
        const g = buildTokenPlinth('artillery_cannon', cx, cz, rToken, plinthH, matIvory);
        g.rotation.y = -0.18;

        // Carriage cheek frame
        const carriageGeo = makeRoundedBox(rToken * 0.72, 0.022 * S, rToken * 1.04, 0.004 * S, 1, 2.3);
        const carriage = makeMesh('artillery_carriage', carriageGeo, matWood);
        carriage.position.set(0, plinthH + 0.012 * S, -0.004 * S);
        g.add(carriage);
        carriageGeo.dispose();

        // Twin spoked brass wheels
        const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S], [0.018 * S, -0.005 * S], [0.018 * S, 0.005 * S], [0, 0.005 * S]
        ], 14));
        for (const [wi, wx] of [[-1, 'l'], [1, 'r']]) {
            const wh = makeMesh(`artillery_wheel_${wx}`, wheelGeo, matBrass);
            wh.rotation.z = Math.PI * 0.5;
            wh.position.set(wi * rToken * 0.48, plinthH + 0.018 * S, 0.006 * S);
            g.add(wh);
        }
        wheelGeo.dispose();

        // Tapered bronze/steel cannon barrel pointing +Z
        const barrelGeo = makeLatheProfile([
            [0, -0.032 * S], [0.015 * S, -0.028 * S], [0.016 * S, -0.006 * S],
            [0.012 * S, 0.032 * S], [0.015 * S, 0.038 * S], [0.009 * S, 0.038 * S], [0, 0.030 * S]
        ], 14);
        const barrel = markNamedPart(makeMesh('artillery_barrel', barrelGeo, matSteel));
        barrel.rotation.x = Math.PI * 0.5 - 0.16;
        barrel.position.set(0, plinthH + 0.032 * S, 0.008 * S);
        g.add(barrel);
        barrelGeo.dispose();
    };

    const buildCavalryToken = (cx, cz, rToken) => {
        const plinthH = 0.016 * S;
        const g = buildTokenPlinth('cavalry_knight', cx, cz, rToken, plinthH, matPrimary);
        g.rotation.y = 0.14;

        // Stylized chess-knight horse bust silhouette
        const horsePts = [
            [-0.014 * S, 0], [0.018 * S, 0], [0.020 * S, 0.028 * S],
            [0.014 * S, 0.056 * S], [0.026 * S, 0.070 * S], [0.022 * S, 0.082 * S],
            [0.004 * S, 0.094 * S], [-0.012 * S, 0.084 * S], [-0.018 * S, 0.052 * S], [-0.016 * S, 0.020 * S]
        ];
        const horseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horsePts, 0.022 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
        }));
        const horse = markNamedPart(makeMesh('cavalry_steed_bust', horseGeo, matIvory));
        horse.position.set(0, plinthH - 0.002 * S, 0);
        g.add(horse);
        horseGeo.dispose();

        const bardingGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.3);
        const barding = makeMesh('cavalry_barding', bardingGeo, matBrass);
        barding.position.set(0, plinthH + 0.018 * S, 0.004 * S);
        g.add(barding);
        bardingGeo.dispose();
    };

    const buildOrderCoinStack = (stackIdx, cx, cz, count) => {
        const coinH = 0.010 * S;
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin, 0], [L.rCoin, coinH * 0.84], [L.rCoin * 0.90, coinH], [0, coinH]
        ], 20));
        let topCoin = null;
        for (let i = 0; i < count; i++) {
            const ox = (i === 0 ? 0 : (rand() - 0.5) * 0.006 * S);
            const oz = (i === 0 ? 0 : (rand() - 0.5) * 0.006 * S);
            const matC = i % 2 === 0 ? matBrass : matIvory;
            const coin = makeMesh(`order_coin_${stackIdx}_${i + 1}`, coinGeo, matC);
            coin.position.set(cx + ox, baseY + i * (coinH + 0.0005 * S), cz + oz);
            coin.rotation.y = rand() * Math.PI * 2;
            animGroup.add(coin);
            topCoin = coin;
        }
        coinGeo.dispose();
        if (topCoin) {
            const decalDia = L.rCoin * 1.64;
            mountSurfaceDecal(`order_coin_decal_${stackIdx}`, topCoin, matOrderDecal, [decalDia, decalDia], {
                face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
            });
        }
    };

    // 2. Hero Commander Token (Center-Back Focal Piece)
    const cmdX = unitTier === 'skirmish' ? -0.052 * S : 0;
    const cmdZ = unitTier === 'skirmish' ? -0.042 * S : unitTier === 'grand_army' ? -0.054 * S : -0.050 * S;
    const cmdPlinthH = 0.022 * S;
    const cmdGroup = buildTokenPlinth('commander_hero', cmdX, cmdZ, L.rCmd, cmdPlinthH, matPrimary);

    const cmdStepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cmdPlinthH - 0.001 * S], [L.rCmd * 0.78, cmdPlinthH - 0.001 * S],
        [L.rCmd * 0.72, cmdPlinthH + 0.010 * S], [0, cmdPlinthH + 0.010 * S]
    ], 16));
    cmdGroup.add(makeMesh('commander_step_tier', cmdStepGeo, matIvory));
    cmdStepGeo.dispose();

    const cmdBaseTop = cmdPlinthH + 0.008 * S;
    const cmdTorsoGeo = makeLatheProfile([
        [0, cmdBaseTop], [L.rCmd * 0.52, cmdBaseTop],
        [L.rCmd * 0.62, cmdBaseTop + 0.030 * S], [L.rCmd * 0.44, cmdBaseTop + 0.056 * S], [0, cmdBaseTop + 0.058 * S]
    ], 16);
    cmdGroup.add(markNamedPart(makeMesh('commander_cuirass', cmdTorsoGeo, matSteel)));
    cmdTorsoGeo.dispose();

    // Pauldrons
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.5));
    for (const [pi, px] of [[-1, 'l'], [1, 'r']]) {
        const pld = makeMesh(`commander_pauldron_${px}`, pauldronGeo, matBrass);
        pld.position.set(pi * L.rCmd * 0.50, cmdBaseTop + 0.044 * S, 0);
        pld.rotation.z = -pi * 0.25;
        cmdGroup.add(pld);
    }
    pauldronGeo.dispose();

    // Crowned Greathelm
    const cmdHelmGeo = makeLatheProfile([
        [0, cmdBaseTop + 0.054 * S], [L.rCmd * 0.44, cmdBaseTop + 0.054 * S],
        [L.rCmd * 0.48, cmdBaseTop + 0.080 * S], [L.rCmd * 0.34, cmdBaseTop + 0.104 * S], [0, cmdBaseTop + 0.110 * S]
    ], 16);
    cmdGroup.add(markNamedPart(makeMesh('commander_greathelm', cmdHelmGeo, matSteel)));
    cmdHelmGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCmd * 0.68, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.3));
    const visor = makeMesh('commander_helm_visor', visorGeo, matBrass);
    visor.position.set(0, cmdBaseTop + 0.078 * S, L.rCmd * 0.38);
    cmdGroup.add(visor);
    visorGeo.dispose();

    const plumeGeo = makeTaperedTube([
        [0, cmdBaseTop + 0.106 * S, 0.008 * S],
        [0, cmdBaseTop + 0.126 * S, -0.008 * S],
        [0, cmdBaseTop + 0.112 * S, -0.032 * S]
    ], [0.008 * S, 0.012 * S, 0.004 * S], 10, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] });
    cmdGroup.add(makeMesh('commander_helm_plume', plumeGeo, matPrimary));
    plumeGeo.dispose();

    // Commander Heater Shield
    const cmdShieldPts = [
        [-0.022 * S, 0.030 * S], [0.022 * S, 0.030 * S],
        [0.020 * S, -0.006 * S], [0, -0.032 * S], [-0.020 * S, -0.006 * S]
    ];
    const cmdShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cmdShieldPts, 0.009 * S, 0.0025 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const cmdShield = markNamedPart(makeMesh('commander_shield', cmdShieldGeo, matPrimary));
    cmdShield.position.set(L.rCmd * 0.44, cmdBaseTop + 0.036 * S, L.rCmd * 0.40);
    cmdShield.rotation.y = 0.42;
    cmdGroup.add(cmdShield);
    cmdShieldGeo.dispose();

    // Localized Emissive Command Crystal under core_pivot (<= 10% surface area)
    const gemCradleGeo = makeLatheProfile([
        [0, cmdBaseTop], [0.013 * S, cmdBaseTop], [0.015 * S, cmdBaseTop + 0.012 * S], [0.009 * S, cmdBaseTop + 0.014 * S], [0, cmdBaseTop + 0.008 * S]
    ], 10);
    const gemCradle = makeMesh('commander_gem_cradle', gemCradleGeo, matBrass);
    gemCradle.position.set(-L.rCmd * 0.46, 0, L.rCmd * 0.34);
    cmdGroup.add(gemCradle);
    gemCradleGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [cmdX - L.rCmd * 0.46, baseY + cmdBaseTop + 0.024 * S, cmdZ + L.rCmd * 0.34], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 16, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 0.85 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.014 * S], [0.010 * S, 0], [0, 0.018 * S]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('commander_energy_crystal', crystalGeo, matGem)));
    crystalGeo.dispose();

    // Optional Command Banner Standard (Asymmetric Vertical Focal Accent)
    if (hasCommandBanner) {
        const poleX = -L.rCmd * 0.44;
        const poleZ = -L.rCmd * 0.34;
        const poleH = 0.195 * S;
        const poleGeo = makeTaperedTube([
            [poleX, cmdBaseTop - 0.002 * S, poleZ],
            [poleX, cmdBaseTop + poleH, poleZ]
        ], [0.0046 * S, 0.0034 * S], 8, 8);
        cmdGroup.add(markNamedPart(makeMesh('commander_banner_pole', poleGeo, matBrass)));
        poleGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
        const finial = makeMesh('commander_banner_finial', finialGeo, matBrass);
        finial.position.set(poleX, cmdBaseTop + poleH + 0.007 * S, poleZ);
        cmdGroup.add(finial);
        finialGeo.dispose();

        const crossbarGeo = makeTaperedTube([
            [poleX - 0.004 * S, cmdBaseTop + poleH - 0.012 * S, poleZ],
            [poleX + 0.068 * S, cmdBaseTop + poleH - 0.012 * S, poleZ]
        ], [0.0032 * S, 0.0026 * S], 6, 6);
        cmdGroup.add(makeMesh('commander_banner_crossbar', crossbarGeo, matBrass));
        crossbarGeo.dispose();

        const flagGeo = makeSubdividedSheet(0.062 * S, 0.072 * S, 0.003 * S, {
            segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.010 * S, pleatAmp: 0.0035 * S, pleatCount: 2, centered: false
        });
        const flagMesh = markNamedPart(makeMesh('commander_banner_flag', flagGeo, matBanner));
        flagMesh.position.set(poleX + 0.032 * S, cmdBaseTop + poleH - 0.014 * S, poleZ);
        flagMesh.receiveShadow = false;
        cmdGroup.add(flagMesh);
        flagGeo.dispose();
    }

    // 3. Tier-Driven Army Roster & Tactical Props (Partitioned Non-Overlapping Zones)
    if (unitTier === 'skirmish') {
        buildInfantryToken(1, 0.074 * S, -0.042 * S, L.rInf, -0.22);
        buildOrderCoinStack(1, 0.072 * S, 0.058 * S, 3);
    } else if (unitTier === 'battalion') {
        buildInfantryToken(1, -0.124 * S, -0.052 * S, L.rInf, 0.24);
        buildInfantryToken(2, 0, 0.070 * S, L.rInf, -0.10);
        buildArtilleryToken(0.124 * S, -0.050 * S, L.rArt);
        buildOrderCoinStack(1, 0.118 * S, 0.070 * S, 3);
    } else {
        buildInfantryToken(1, -0.112 * S, -0.058 * S, L.rInf, 0.20);
        buildInfantryToken(2, -0.020 * S, 0.074 * S, L.rInf, -0.08);
        buildInfantryToken(3, -0.204 * S, -0.058 * S, L.rInf, 0.34);
        buildArtilleryToken(0.116 * S, -0.056 * S, L.rArt);
        buildCavalryToken(0.214 * S, -0.056 * S, L.rInf);
        buildOrderCoinStack(1, 0.088 * S, 0.074 * S, 4);
        buildOrderCoinStack(2, 0.186 * S, 0.074 * S, 2);
    }

    // 4. Tactical Unit Reference Card (Front-Left Cavity Zone)
    const cardX = unitTier === 'skirmish' ? -0.068 * S : unitTier === 'grand_army' ? -0.162 * S : -0.112 * S;
    const cardZ = unitTier === 'skirmish' ? 0.058 * S : unitTier === 'grand_army' ? 0.074 * S : 0.070 * S;
    const cardW = 0.106 * S;
    const cardD = 0.072 * S;
    const cardH = 0.007 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, cardD, 0.002 * S, 1, 2.2);
    const cardMesh = markNamedPart(makeMesh('tactical_unit_card', cardGeo, matIvory));
    cardMesh.position.set(cardX, baseY + cardH * 0.5, cardZ);
    cardMesh.rotation.y = 0.05;
    animGroup.add(cardMesh);
    cardGeo.dispose();

    mountSurfaceDecal('tactical_unit_card_decal', cardMesh, matCardDecal, [cardW * 0.90, cardD * 0.88], {
        face: '+y', surfaceOffset: 0.0025 * S, parent: animGroup
    });

    // 5. Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.trayH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, L.trayH + 0.14 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_army_tokens_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}