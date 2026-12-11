// Asset: gold_medal | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Shading: hybrid (vinyl_chibi)
// Layered championship gold medal with 3D star crest, silk V-ribbon, laurel sprigs, and walnut display stand.

export const meta = {
    id: 'gold_medal',
    name: 'Championship Gold Medal',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'achievement_award'],
    sceneTags: ['medal', 'gold', 'trophy', 'award', 'loot', 'pickup', 'ribbon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'gold', options: ['gold', 'rose_gold', 'platinum'] },
        ribbonColor: { type: 'color', group: 'style', default: '' },
        medalDiameter: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasLaurelWreath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Gold', values: { edition: 'gold', ribbonColor: '', medalDiameter: 0.26, hasLaurelWreath: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprint Ribbon Medal', values: { edition: 'gold', ribbonColor: '#2F6FD6', medalDiameter: 0.20, hasLaurelWreath: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Platinum Sovereign', values: { edition: 'platinum', ribbonColor: '', medalDiameter: 0.34, hasLaurelWreath: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Victory Crest', values: { edition: 'gold', ribbonColor: '#FF9E2C', medalDiameter: 0.28, hasLaurelWreath: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Rose Medallion', values: { edition: 'rose_gold', ribbonColor: '#3B8C5A', medalDiameter: 0.26, hasLaurelWreath: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['silver_medal', 'bronze_medal', 'championship_trophy_cup', 'velvet_medal_display_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['gold', 'rose_gold', 'platinum'], 'gold');
    const ribbonColor = typeof options.ribbonColor === 'string' ? options.ribbonColor.trim() : '';
    const medalDiameter = clamp(options.medalDiameter, 0.20, 0.34, 0.26);
    const hasLaurelWreath = options.hasLaurelWreath !== undefined ? Boolean(options.hasLaurelWreath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, ribbonColor, medalDiameter, hasLaurelWreath, nightMode, scale: S });

    const roleRarity = edition === 'platinum' ? 'legendary' : edition === 'rose_gold' ? 'epic' : 'rare';
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: roleRarity
    });

    const PALETTES = {
        gold: { disc: '#D9A73E', bezel: '#F0C85A', ribbon: '#C93B4B', enamel: '#9E2232', gem: '#FF9E2C', velvet: '#7A1F2B', wood: '#6E4726' },
        rose_gold: { disc: '#D6947A', bezel: '#EDB39B', ribbon: '#2F6FD6', enamel: '#1E4C9A', gem: '#FF3B6B', velvet: '#1C3566', wood: '#5A3A22' },
        platinum: { disc: '#C4D0DC', bezel: '#E4ECF5', ribbon: '#2B5B84', enamel: '#1A3A5A', gem: '#00E5FF', velvet: '#1B2D45', wood: '#4A3933' }
    };
    const pal = PALETTES[edition] || PALETTES.gold;
    const ribHex = resolveHex(ribbonColor, pal.ribbon);
    const gemHex = resolveHex(ribbonColor, pal.gem);

    const rMedal = (medalDiameter * 0.5) * S;
    const rInner = rMedal * 0.80;
    const halfThick = 0.014 * S;
    const bezelHalfThick = 0.023 * S;
    const standW = rMedal * 1.68;
    const standD = 0.132 * S;
    const standH = 0.044 * S;
    const velvetTopY = standH + 0.014 * S;
    const medalCenterY = velvetTopY + rMedal - 0.012 * S;
    const medalTopY = medalCenterY + rMedal;
    const barY = medalTopY + 0.034 * S;

    const L = strictLayout({
        S, rMedal, rInner, halfThick, bezelHalfThick,
        standW, standD, standH, velvetTopY, medalCenterY, medalTopY, barY,
        rGem: Math.max(0.016 * S, rMedal * 0.15),
        rBead: Math.max(0.007 * S, rMedal * 0.056),
        starDepth: 0.014 * S,
        ribbonW: 0.046 * S,
        ribbonThick: 0.006 * S,
        hasLaurelWreath
    });

    const matDisc = makeMat('mat_medal_disc', 'primary_surface', {
        color: pal.disc, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none', aoMode: 'warm'
    });
    const matBezel = makeMat('mat_medal_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_medal_ribbon', 'cloth_accent', {
        color: ribHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matEnamel = makeMat('mat_medal_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matGem = makeMat('mat_medal_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.22,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const backDecalMat = makeCanvasDecal('mat_medal_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.disc;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#6E4C14';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#5C3C0E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.fillText('1ST', cx, cy - h * 0.06, w * 0.62);

        ctx.font = `bold ${Math.round(w * 0.072)}px sans-serif`;
        ctx.fillText('CHAMPION', cx, cy + h * 0.11, w * 0.66);

        ctx.font = `600 ${Math.round(w * 0.052)}px sans-serif`;
        ctx.fillText('GRAND AWARD', cx, cy + h * 0.23, w * 0.56);
    }, { size: 512, roughness: 0.32, metalness: 0.50, clipCircle: true });

    const plaqueDecalMat = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5B94C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B4812';
        ctx.lineWidth = h * 0.07;
        ctx.strokeRect(w * 0.03, h * 0.10, w * 0.94, h * 0.80);
        ctx.fillStyle = '#4A2F08';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.44)}px sans-serif`;
        ctx.fillText('GOLD · 1ST PLACE', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.gold;
        const rCol = rHex(applied.ribbonColor, p.ribbon);
        const gCol = rHex(applied.ribbonColor, p.gem);
        if (matByName.mat_medal_disc) matByName.mat_medal_disc.color.set(p.disc);
        if (matByName.mat_medal_bezel) matByName.mat_medal_bezel.color.set(p.bezel);
        if (matByName.mat_medal_ribbon) matByName.mat_medal_ribbon.color.set(rCol);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_medal_enamel) matByName.mat_medal_enamel.color.set(p.enamel);
        if (matByName.mat_medal_gem) {
            matByName.mat_medal_gem.color.set(gCol);
            setDayEmissive(matByName.mat_medal_gem, gCol, 0.22);
            setNightEmissive(matByName.mat_medal_gem, gCol, 1.45);
        }
    });

    // 1. Walnut & Velvet Display Plinth
    const woodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.008 * S, 2, 2.4, 0.94));
    const standBase = markNamedPart(makeMesh('stand_wood_base', woodGeo, matWood));
    standBase.position.set(0, L.standH * 0.5, 0);
    animGroup.add(standBase);
    woodGeo.dispose();

    const velvetGeo = makeRoundedBox(L.standW - 0.028 * S, 0.022 * S, L.standD - 0.028 * S, 0.007 * S, 2, 2.3);
    const velvetPad = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
    velvetPad.position.set(0, L.standH + 0.003 * S, 0);
    animGroup.add(velvetPad);
    velvetGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.044 * S, 0.006 * S, 2, 2.3));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const cradle = makeMesh(`stand_cradle_${tag}`, cradleGeo, matBezel);
        cradle.position.set(sgn * L.rMedal * 0.44, L.velvetTopY + 0.012 * S, 0);
        cradle.rotation.z = -sgn * 0.28;
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plateW = L.standW * 0.62;
    const plateH = L.standH * 0.54;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.010 * S, 0.002 * S, 1, 2.4));
    const standPlate = markNamedPart(makeMesh('stand_nameplate', plateGeo, matBezel));
    standPlate.position.set(0, L.standH * 0.50, L.standD * 0.5 + 0.002 * S);
    animGroup.add(standPlate);
    plateGeo.dispose();

    mountSurfaceDecal('stand_nameplate_decal', standPlate, plaqueDecalMat, [plateW * 0.88, plateH * 0.78], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045
    });

    // 2. Hero Medallion Body (Core Disc, Bezel, Enamel Ring, Back Engraved Decal)
    const discGeo = makeLatheProfile([
        [0, -L.halfThick],
        [L.rInner, -L.halfThick],
        [L.rInner + 0.006 * S, -L.halfThick * 0.70],
        [L.rInner + 0.006 * S, L.halfThick * 0.70],
        [L.rInner, L.halfThick],
        [0, L.halfThick]
    ], 28);
    const medalDisc = markNamedPart(makeMesh('medal_core_disc', discGeo, matDisc));
    medalDisc.rotation.x = Math.PI * 0.5;
    medalDisc.position.set(0, L.medalCenterY, 0);
    animGroup.add(medalDisc);
    discGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner - 0.004 * S, -L.bezelHalfThick * 0.82],
        [L.rInner + 0.006 * S, -L.bezelHalfThick],
        [L.rMedal - 0.005 * S, -L.bezelHalfThick],
        [L.rMedal, -L.bezelHalfThick * 0.52],
        [L.rMedal, L.bezelHalfThick * 0.52],
        [L.rMedal - 0.005 * S, L.bezelHalfThick],
        [L.rInner + 0.006 * S, L.bezelHalfThick],
        [L.rInner - 0.004 * S, L.bezelHalfThick * 0.82],
        [L.rInner - 0.004 * S, -L.bezelHalfThick * 0.82]
    ], 32));
    const medalBezel = markNamedPart(makeMesh('medal_outer_bezel', bezelGeo, matBezel));
    medalBezel.rotation.x = Math.PI * 0.5;
    medalBezel.position.set(0, L.medalCenterY, 0);
    animGroup.add(medalBezel);
    bezelGeo.dispose();

    const enamelGeo = makeLatheProfile([
        [L.rInner * 0.74, L.halfThick - 0.004 * S],
        [L.rInner * 0.96, L.halfThick - 0.004 * S],
        [L.rInner * 0.96, L.halfThick + 0.0055 * S],
        [L.rInner * 0.74, L.halfThick + 0.0055 * S],
        [L.rInner * 0.74, L.halfThick - 0.004 * S]
    ], 28);
    const medalEnamel = markNamedPart(makeMesh('medal_enamel_ring', enamelGeo, matEnamel));
    medalEnamel.rotation.x = Math.PI * 0.5;
    medalEnamel.position.set(0, L.medalCenterY, 0);
    animGroup.add(medalEnamel);
    enamelGeo.dispose();

    const backDiam = L.rInner * 2 * 0.86;
    mountSurfaceDecal('medal_back_decal', medalDisc, backDecalMat, [backDiam, backDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Sculpted 5-Pointed Victory Star & Core Energy Gem Pivot
    const starPts = [];
    const rStarOuter = L.rInner * 0.68;
    const rStarInner = rStarOuter * 0.42;
    for (let i = 0; i < 10; i++) {
        const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? rStarOuter : rStarInner;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.starDepth, 0.003 * S, { bevelSegments: 2, cornerRadius: 0.003 * S }));
    const medalStar = markNamedPart(makeMesh('medal_hero_star', starGeo, matBezel));
    medalStar.position.set(0, L.medalCenterY, L.halfThick - 0.002 * S);
    animGroup.add(medalStar);
    starGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.medalCenterY, L.halfThick + L.starDepth + 0.001 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemRaw = makeLatheProfile([
        [0, -L.rGem * 0.45],
        [L.rGem, 0],
        [L.rGem * 0.52, L.rGem * 0.42],
        [0, L.rGem * 0.56]
    ], 8);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    const medalGem = markNamedPart(makeMesh('medal_center_gem', gemGeo, matGem, false));
    medalGem.rotation.x = Math.PI * 0.5;
    corePivot.add(medalGem);
    gemGeo.dispose();

    // 4. Perimeter Gold Bezel Studs (Chunky Vinyl Hardware)
    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    const rBeadRing = (L.rInner + L.rMedal) * 0.5;
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25 + Math.PI * 0.125;
        const bx = Math.cos(ang) * rBeadRing;
        const by = L.medalCenterY + Math.sin(ang) * rBeadRing;
        const bead = makeMesh(`medal_bezel_stud_${i + 1}`, beadGeo, matBezel);
        bead.position.set(bx, by, L.bezelHalfThick - 0.001 * S);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 5. Top Bail Ring, Ribbon Bar, & Draped Silk V-Ribbon Loop
    const bailPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        bailPts.push([Math.cos(a) * 0.018 * S, L.medalTopY + 0.014 * S + Math.sin(a) * 0.018 * S, 0]);
    }
    const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0065 * S, 16, 8, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('medal_bail_loop', bailGeo, matBezel)));
    bailGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribbonW * 1.32, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.3));
    const ribbonBar = markNamedPart(makeMesh('medal_ribbon_bar', barGeo, matBezel));
    ribbonBar.position.set(0, L.barY, 0);
    animGroup.add(ribbonBar);
    barGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const ribPts = [
            [sgn * 0.015 * S, L.barY, 0],
            [sgn * L.rMedal * 0.34, L.barY + 0.088 * S, -0.010 * S],
            [sgn * L.rMedal * 0.62, L.barY + 0.142 * S, -0.026 * S],
            [sgn * L.rMedal * 0.56, L.medalCenterY + L.rMedal * 0.44, -0.052 * S],
            [sgn * L.rMedal * 0.24, L.medalCenterY - L.rMedal * 0.16, -0.058 * S],
            [sgn * 0.016 * S, L.standH * 0.55, -L.standD * 0.26]
        ];
        const ribGeo = makeTaperedTube(ribPts, L.ribbonW * 0.5, 22, 8, {
            profile: 'ribbon', aspect: L.ribbonThick / L.ribbonW, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`ribbon_loop_${tag}`, ribGeo, matRibbon)));
        ribGeo.dispose();

        const stripeGeo = makeTaperedTube(ribPts, L.ribbonW * 0.14, 22, 6, {
            profile: 'ribbon', aspect: (L.ribbonThick + 0.004 * S) / (L.ribbonW * 0.28), normalHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`ribbon_gold_stripe_${tag}`, stripeGeo, matBezel));
        stripeGeo.dispose();
    }

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const backClasp = markNamedPart(makeMesh('ribbon_back_clasp', claspGeo, matBezel));
    backClasp.position.set(0, L.medalCenterY - L.rMedal * 0.18, -0.056 * S);
    animGroup.add(backClasp);
    claspGeo.dispose();

    // 6. Optional Structure: Sculpted Twin Laurel Wreath, Victory Crown Finial & Plinth Brass Corners
    if (L.hasLaurelWreath) {
        const leafPts = [
            [0, 0], [0.008 * S, 0.008 * S], [0.009 * S, 0.020 * S],
            [0, 0.030 * S], [-0.009 * S, 0.020 * S], [-0.008 * S, 0.008 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.006 * S, 0.0015 * S, { bevelSegments: 1 }));

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const stemPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const ang = (-0.36 + t * 0.78) * Math.PI;
                const rArc = L.rMedal + 0.004 * S;
                stemPts.push([sgn * Math.cos(ang) * rArc, L.medalCenterY + Math.sin(ang) * rArc, 0.005 * S]);
            }
            const stemGeo = makeTaperedTube(stemPts, [0.005 * S, 0.004 * S, 0.003 * S], 12, 6);
            animGroup.add(markNamedPart(makeMesh(`laurel_stem_${tag}`, stemGeo, matBezel)));
            stemGeo.dispose();

            for (let i = 0; i < 6; i++) {
                const t = 0.12 + (i / 5) * 0.78;
                const ang = (-0.36 + t * 0.78) * Math.PI;
                const rArc = L.rMedal + 0.003 * S;
                const lx = sgn * Math.cos(ang) * rArc;
                const ly = L.medalCenterY + Math.sin(ang) * rArc;
                const leaf = makeMesh(`laurel_leaf_${tag}_${i + 1}`, leafGeo, matBezel);
                leaf.position.set(lx, ly, 0.006 * S);
                leaf.rotation.z = sgn * (ang - Math.PI * 0.36) + (i % 2 === 0 ? 0.28 : -0.28) * sgn;
                leaf.rotation.y = -sgn * 0.22;
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        const crownPts = [
            [-0.026 * S, 0], [0.026 * S, 0], [0.032 * S, 0.022 * S],
            [0.016 * S, 0.012 * S], [0, 0.028 * S], [-0.016 * S, 0.012 * S], [-0.032 * S, 0.022 * S]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.014 * S, 0.002 * S, { bevelSegments: 1 }));
        const crownMesh = markNamedPart(makeMesh('medal_crown_finial', crownGeo, matBezel));
        crownMesh.position.set(0, L.medalTopY - 0.006 * S, 0.008 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.3));
        for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const corner = makeMesh(`stand_brass_corner_${ci}`, cornerGeo, matBezel);
            corner.position.set(sx * (L.standW * 0.5 - 0.010 * S), L.standH - 0.004 * S, sz * (L.standD * 0.5 - 0.010 * S));
            animGroup.add(corner);
        }
        cornerGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.medalCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gold_medal_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}