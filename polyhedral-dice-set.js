// Asset: polyhedral_dice_set | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase
export const meta = {
    id: 'polyhedral_dice_set',
    name: 'Polyhedral Dice Set',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_game_piece'],
    sceneTags: ['dice', 'polyhedral', 'd20', 'rpg', 'boardgame', 'tabletop', 'tray', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dieSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasDiceTray: { type: 'boolean', group: 'structure', default: true },
        diceSetTier: { type: 'select', group: 'structure', default: 'full_7', options: ['core_4', 'full_7'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane 7-Die Tray',
            values: { rarity: 'epic', accentColor: '', dieSize: 1.0, hasDiceTray: true, diceSetTier: 'full_7', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Core Mat',
            values: { rarity: 'rare', accentColor: '', dieSize: 0.85, hasDiceTray: false, diceSetTier: 'core_4', nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Dragonlord Set',
            values: { rarity: 'legendary', accentColor: '', dieSize: 1.15, hasDiceTray: true, diceSetTier: 'full_7', nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Runic Night Roll',
            values: { rarity: 'epic', accentColor: '#00E5FF', dieSize: 1.05, hasDiceTray: true, diceSetTier: 'full_7', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Mat Full Set',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', dieSize: 1.0, hasDiceTray: false, diceSetTier: 'full_7', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tabletop_dice_tower', 'wooden_chess_king', 'antique_boardgame_box', 'gilded_fate_tokens'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dieSize = clamp(options.dieSize, 0.85, 1.18, 1.0);
    const hasDiceTray = options.hasDiceTray !== undefined ? Boolean(options.hasDiceTray) : true;
    const diceSetTier = pick(options.diceSetTier, ['core_4', 'full_7'], 'full_7');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, dieSize, hasDiceTray, diceSetTier, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            diePrimary: '#2F6FD6',
            dieSecondary: '#4B8CE8',
            metal: '#B8C4D0',
            wood: '#8B5A32',
            velvet: '#223558',
            glow: '#00E5FF',
            ink: '#FFF6E5'
        },
        epic: {
            diePrimary: '#7E46D9',
            dieSecondary: '#4A2E8A',
            metal: '#D4A24C',
            wood: '#6E4726',
            velvet: '#3B224C',
            glow: '#FF3B6B',
            ink: '#FFF6E5'
        },
        legendary: {
            diePrimary: '#C93B4B',
            dieSecondary: '#8E2434',
            metal: '#E6B84C',
            wood: '#563925',
            velvet: '#4E1D27',
            glow: '#FF9E2C',
            ink: '#FFF6E5'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ds = dieSize * S;
    const L = strictLayout({
        S,
        ds,
        trayW: 0.48 * ds,
        trayD: 0.40 * ds,
        trayH: 0.068 * S,
        wallT: 0.028 * S,
        recessD: 0.044 * S,
        linerH: 0.006 * S,
        matH: 0.012 * S,
        feltTopY: hasDiceTray ? (0.068 - 0.044 + 0.006) * S : 0.012 * S,
        rD20: 0.056 * ds,
        rD12: 0.042 * ds,
        rD10: 0.040 * ds,
        rD10p: 0.036 * ds,
        rD8: 0.040 * ds,
        d6Size: 0.058 * ds,
        rD4: 0.034 * ds,
        rCradle: 0.052 * ds,
        cradleH: 0.018 * S,
        rCoin: 0.019 * ds,
        coinH: 0.005 * S,
        rRivet: 0.0055 * S,
        plaqueW: 0.13 * ds,
        plaqueH: 0.034 * S,
        plaqueD: 0.008 * S,
        d20CenterY: (hasDiceTray ? (0.068 - 0.044 + 0.006) * S : 0.012 * S) + 0.014 * S + 0.056 * ds * 0.84
    });

    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDiePrimary = makeMat('mat_die_primary', 'primary_surface', {
        color: pal.diePrimary, roughness: 0.16, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matDieSecondary = makeMat('mat_die_secondary', 'secondary_trim', {
        color: pal.dieSecondary, roughness: 0.22, metalness: 0.18, clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matRuneGlow = makeMat('mat_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matD6Decal = makeCanvasDecal('mat_d6_pips_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        const pips = [
            [0.32, 0.28], [0.68, 0.28],
            [0.32, 0.50], [0.68, 0.50],
            [0.32, 0.72], [0.68, 0.72]
        ];
        for (const [px, py] of pips) {
            ctx.beginPath();
            ctx.arc(w * px, h * py, w * 0.072, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.38 });

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D15';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCANE DICE', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.metal);
        if (matByName.mat_die_primary) matByName.mat_die_primary.color.set(p.diePrimary);
        if (matByName.mat_die_secondary) matByName.mat_die_secondary.color.set(p.dieSecondary);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.30);
            setNightEmissive(matByName.mat_rune_core, g, 1.45);
        }
    });

    const groundFacetedGeo = (rawGeo, rotX, rotY, rotZ) => {
        if (rotX) rawGeo.rotateX(rotX);
        if (rotY) rawGeo.rotateY(rotY);
        if (rotZ) rawGeo.rotateZ(rotZ);
        const faceted = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.16, 0.65);
        faceted.computeBoundingBox();
        const minY = faceted.boundingBox ? faceted.boundingBox.min.y : 0;
        faceted.translate(0, -minY, 0);
        return faceted;
    };

    if (hasDiceTray) {
        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.recessD, 0.010 * S, { upAxis: '+y' });
        const trayMesh = markNamedPart(makeMesh('dice_tray_body', trayGeo, matWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const innerW = L.trayW - L.wallT * 2 - 0.008 * S;
        const innerD = L.trayD - L.wallT * 2 - 0.008 * S;
        const linerGeo = makeRoundedBox(innerW, L.linerH, innerD, 0.002 * S, 1, 2.2);
        const linerMesh = markNamedPart(makeMesh('dice_tray_velvet_liner', linerGeo, matVelvet));
        linerMesh.position.set(0, L.trayH - L.recessD + L.linerH * 0.5, 0);
        animGroup.add(linerMesh);
        linerGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH * 0.86, 0.044 * S, 0.005 * S, 1, 2.3));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const cornerX = L.trayW * 0.5 - 0.014 * S;
        const cornerZ = L.trayD * 0.5 - 0.014 * S;
        for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const clasp = makeMesh(`tray_corner_clasp_${ci}`, claspGeo, matBrass);
            clasp.position.set(sx * cornerX, L.trayH * 0.5, sz * cornerZ);
            animGroup.add(clasp);

            const rivTop = makeMesh(`tray_corner_rivet_top_${ci}`, rivetGeo, matBrass);
            rivTop.position.set(sx * (L.trayW * 0.5 - L.wallT * 0.5), L.trayH + 0.001 * S, sz * (L.trayD * 0.5 - L.wallT * 0.5));
            animGroup.add(rivTop);
        }
        claspGeo.dispose();

        const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.42, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4));
        const rearBar = makeMesh('tray_rear_trim_bar', rearBarGeo, matBrass);
        rearBar.position.set(0, L.trayH * 0.52, -L.trayD * 0.5 - 0.002 * S);
        animGroup.add(rearBar);
        rearBarGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.002 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(0, L.trayH * 0.50, L.trayD * 0.5 + L.plaqueD * 0.25);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        for (const [ri, sx] of [[1, -1], [2, 1]]) {
            const pRiv = makeMesh(`tray_plaque_rivet_${ri}`, rivetGeo, matBrass);
            pRiv.position.set(sx * (L.plaqueW * 0.44), L.trayH * 0.50, L.trayD * 0.5 + L.plaqueD * 0.70);
            animGroup.add(pRiv);
        }
        rivetGeo.dispose();

        mountSurfaceDecal('decal_tray_plaque', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.84, L.plaqueH * 0.80], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0035, parent: animGroup
        });
    } else {
        const matGeo = makeRoundedBox(L.trayW * 0.92, L.matH, L.trayD * 0.92, 0.005 * S, 2, 2.3);
        const matMesh = markNamedPart(makeMesh('dice_rolling_mat', matGeo, matVelvet));
        matMesh.position.set(0, L.matH * 0.5, 0);
        animGroup.add(matMesh);
        matGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.94, L.matH * 0.65, L.trayD * 0.94, 0.004 * S, 1, 2.3));
        const rimMesh = makeMesh('dice_mat_brass_rim', rimGeo, matBrass);
        rimMesh.position.set(0, L.matH * 0.325, 0);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6);
        for (const [si, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const stud = makeMesh(`dice_mat_corner_stud_${si}`, studGeo, matBrass);
            stud.position.set(sx * (L.trayW * 0.42), L.matH + 0.001 * S, sz * (L.trayD * 0.41));
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    const cradleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCradle * 1.06, 0], [L.rCradle * 1.02, L.cradleH * 0.55],
        [L.rCradle * 0.82, L.cradleH], [L.rCradle * 0.56, L.cradleH * 0.55], [0, L.cradleH * 0.55]
    ], 16));
    const cradleBase = markNamedPart(makeMesh('d20_cradle_pedestal', cradleBaseGeo, matBrass));
    cradleBase.position.set(0, L.feltTopY - 0.002 * S, 0);
    animGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const runeRingGeo = makeLatheProfile([
        [L.rCradle * 0.88, 0], [L.rCradle * 1.09, 0], [L.rCradle * 1.09, 0.006 * S], [L.rCradle * 0.88, 0.006 * S]
    ], 18);
    const runeRing = markNamedPart(makeMesh('d20_cradle_rune_ring', runeRingGeo, matRuneGlow, false));
    runeRing.position.set(0, L.feltTopY + L.cradleH * 0.25, 0);
    animGroup.add(runeRing);
    runeRingGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * ds, 0.026 * ds, 0.014 * ds, 0.003 * S, 1, 2.3));
    for (let i = 0; i < 3; i++) {
        const ang = (i * 2 * Math.PI) / 3 + Math.PI / 6;
        const prong = makeMesh(`d20_cradle_prong_${i + 1}`, prongGeo, matBrass);
        prong.position.set(
            Math.cos(ang) * L.rCradle * 0.88,
            L.feltTopY + L.cradleH + 0.006 * ds,
            Math.sin(ang) * L.rCradle * 0.88
        );
        prong.rotation.set(0, -ang, 0);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.d20CenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.75 }
    });

    const d20Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rD20, 0)), 0.18, 0.65);
    const d20Mesh = markNamedPart(makeMesh('die_d20_hero', d20Geo, matDiePrimary));
    corePivot.add(d20Mesh);
    d20Geo.dispose();

    const d20CapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rD20 * 0.24, 0)));
    const d20TopGem = makeMesh('die_d20_crown_rune', d20CapGeo, matRuneGlow, false);
    d20TopGem.position.set(0, L.rD20 * 0.88, 0);
    corePivot.add(d20TopGem);
    d20CapGeo.dispose();

    const d20BandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rD20 * 0.91, -0.004 * ds], [L.rD20 * 0.99, -0.002 * ds],
        [L.rD20 * 0.99, 0.002 * ds], [L.rD20 * 0.91, 0.004 * ds]
    ], 10));
    const d20Band = makeMesh('die_d20_inlay_ring', d20BandGeo, matBrass);
    d20Band.rotation.set(0.28, 0, 0.18);
    corePivot.add(d20Band);
    d20BandGeo.dispose();

    const d12Geo = groundFacetedGeo(new THREE.DodecahedronGeometry(L.rD12, 0), 0.55, 0.35 + (rand() - 0.5) * 0.12, 0);
    const d12Mesh = markNamedPart(makeMesh('die_d12', d12Geo, matDieSecondary));
    d12Mesh.position.set(-0.132 * ds, L.feltTopY - 0.002 * S, -0.072 * ds);
    animGroup.add(d12Mesh);
    d12Geo.dispose();

    const d8Geo = groundFacetedGeo(new THREE.OctahedronGeometry(L.rD8, 0), Math.acos(1 / Math.sqrt(3)), 0.25 + (rand() - 0.5) * 0.12, Math.PI * 0.25);
    const d8Mesh = markNamedPart(makeMesh('die_d8', d8Geo, matDiePrimary));
    d8Mesh.position.set(0.132 * ds, L.feltTopY - 0.002 * S, -0.072 * ds);
    animGroup.add(d8Mesh);
    d8Geo.dispose();

    const d6Geo = makeRoundedBox(L.d6Size, L.d6Size, L.d6Size, L.d6Size * 0.14, 2, 2.35);
    const d6Mesh = markNamedPart(makeMesh('die_d6', d6Geo, matDiePrimary));
    d6Mesh.position.set(-0.132 * ds, L.feltTopY + L.d6Size * 0.5 - 0.002 * S, 0.074 * ds);
    d6Mesh.rotation.y = 0.22 + (rand() - 0.5) * 0.10;
    animGroup.add(d6Mesh);
    d6Geo.dispose();

    mountSurfaceDecal('decal_d6_top', d6Mesh, matD6Decal, [L.d6Size * 0.72, L.d6Size * 0.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup
    });

    const d10Raw = makeLatheProfile([
        [0, -L.rD10 * 0.92], [L.rD10, -L.rD10 * 0.14], [L.rD10, L.rD10 * 0.14], [0, L.rD10 * 0.92]
    ], 5);
    const d10Geo = groundFacetedGeo(d10Raw, 0.72, -0.30 + (rand() - 0.5) * 0.12, 0.18);
    const d10Mesh = markNamedPart(makeMesh('die_d10', d10Geo, matDieSecondary));
    d10Mesh.position.set(0.132 * ds, L.feltTopY - 0.002 * S, 0.074 * ds);
    animGroup.add(d10Mesh);
    d10Geo.dispose();

    if (diceSetTier === 'full_7') {
        const d4Geo = groundFacetedGeo(new THREE.TetrahedronGeometry(L.rD4, 0), Math.atan(Math.SQRT2), 0.15 + (rand() - 0.5) * 0.12, Math.PI * 0.25);
        const d4Mesh = markNamedPart(makeMesh('die_d4', d4Geo, matDiePrimary));
        d4Mesh.position.set(0.0, L.feltTopY - 0.002 * S, 0.114 * ds);
        animGroup.add(d4Mesh);
        d4Geo.dispose();

        const d10pRaw = makeLatheProfile([
            [0, -L.rD10p * 0.92], [L.rD10p, -L.rD10p * 0.14], [L.rD10p, L.rD10p * 0.14], [0, L.rD10p * 0.92]
        ], 5);
        const d10pGeo = groundFacetedGeo(d10pRaw, 0.70, 0.48 + (rand() - 0.5) * 0.12, -0.15);
        const d10pMesh = markNamedPart(makeMesh('die_d10_percentile', d10pGeo, matDiePrimary));
        d10pMesh.position.set(0.0, L.feltTopY - 0.002 * S, -0.114 * ds);
        animGroup.add(d10pMesh);
        d10pGeo.dispose();

        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin, 0], [L.rCoin, L.coinH], [L.rCoin * 0.78, L.coinH * 1.15], [0, L.coinH * 1.15]
        ], 14));
        for (let k = 0; k < 3; k++) {
            const coin = makeMesh(`fate_token_coin_${k + 1}`, coinGeo, matBrass);
            const jitterX = (k === 1 ? 0.003 : k === 2 ? -0.002 : 0) * ds;
            const jitterZ = (k === 1 ? -0.002 : k === 2 ? 0.003 : 0) * ds;
            coin.position.set(-0.072 * ds + jitterX, L.feltTopY - 0.001 * S + k * L.coinH * 1.05, 0.112 * ds + jitterZ);
            animGroup.add(coin);
        }
        coinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.trayH * 0.5 + 0.03 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_polyhedral_dice_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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