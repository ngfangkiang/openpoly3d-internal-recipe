// Asset: iron_greaves | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated pair of forged iron knight greaves with hinged rear calf plates, poleyns, and optional sabaton spurs.

export const meta = {
    id: 'iron_greaves',
    name: 'Iron Greaves',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_legs', 'hinged_calf_plate', 'articulated_knee_cop'],
    sceneTags: ['armor', 'greaves', 'knight', 'medieval', 'wearable', 'iron'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'knight_steel', 'obsidian_guard'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSabatonSpurs: { type: 'boolean', group: 'structure', default: true },
        hasRuneCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Vanguard', values: { colorway: 'forged_iron', fitClearance: 1.0, openAmount: 0.0, hasSabatonSpurs: true, hasRuneCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Compact', values: { colorway: 'forged_iron', fitClearance: 0.95, openAmount: 0.0, hasSabatonSpurs: false, hasRuneCore: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Steel', values: { colorway: 'knight_steel', fitClearance: 1.15, openAmount: 0.2, hasSabatonSpurs: true, hasRuneCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Obsidian Open', values: { colorway: 'obsidian_guard', fitClearance: 1.05, openAmount: 0.6, hasSabatonSpurs: true, hasRuneCore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tourney Half-Open', values: { colorway: 'knight_steel', fitClearance: 1.0, openAmount: 0.4, hasSabatonSpurs: false, hasRuneCore: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_gauntlets', 'iron_pauldron_pair', 'paladin_helm', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCurvedPatch, makeCogPoints, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'knight_steel', 'obsidian_guard'], 'forged_iron');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSabatonSpurs = options.hasSabatonSpurs !== undefined ? Boolean(options.hasSabatonSpurs) : true;
    const hasRuneCore = options.hasRuneCore !== undefined ? Boolean(options.hasRuneCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSabatonSpurs, hasRuneCore, nightMode, scale: S });

    const PALETTES = {
        forged_iron: { plate: '#4A525E', trim: '#9DAAB8', brass: '#D4A24C', leather: '#5A3A22', liner: '#3D3530', core: '#FF9E2C', crest: '#D4A24C' },
        knight_steel: { plate: '#B4C0CE', trim: '#3D444E', brass: '#D8AA52', leather: '#4B3220', liner: '#2F5FA8', core: '#00E5FF', crest: '#2F6FD6' },
        obsidian_guard: { plate: '#2F353F', trim: '#A67A4B', brass: '#D4A24C', leather: '#4A262D', liner: '#6E2634', core: '#FF3B6B', crest: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier: roleProfile.recommendedPauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance });

    const L = strictLayout({
        S,
        fitClearance,
        stanceHalfX: Math.max(0.145 * S, (clr.torsoHalfW || 0.14) * 0.72 * S * fitClearance),
        shinH: 0.43 * S,
        rAnkle: 0.064 * S * fitClearance,
        rCalf: 0.088 * S * fitClearance,
        rTop: 0.080 * S * fitClearance,
        plateThick: 0.014 * S,
        kneeY: 0.445 * S,
        kneeW: 0.168 * S * fitClearance,
        kneeH: 0.150 * S,
        rHinge: 0.013 * S,
        rRivet: 0.0075 * S,
        rSpur: 0.024 * S
    });

    const matPlate = makeMat('mat_iron_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_steel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matLiner = makeMat('mat_padded_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_greave_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#262C35';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.crest;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.12);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.48);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        if (matByName.mat_iron_plate) matByName.mat_iron_plate.color.set(p.plate);
        if (matByName.mat_steel_trim) matByName.mat_steel_trim.color.set(p.trim);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_padded_liner) matByName.mat_padded_liner.color.set(p.liner);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.22);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.45);
        }
    });

    const makeShinProfile = (rx, rz, keelBoost) => {
        const pts = [];
        const n = 16;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const frontKeel = sa > 0 ? Math.pow(sa, 3) * keelBoost : 0;
            const rearFlat = sa < -0.35 ? 0.90 : 1.0;
            pts.push([ca * rx, sa * rz * rearFlat + frontKeel]);
        }
        return pts;
    };

    const sAnkle = makeShinProfile(L.rAnkle, L.rAnkle * 1.06, 0.014 * S);
    const sLower = makeShinProfile(L.rAnkle * 1.16, L.rAnkle * 1.24, 0.022 * S);
    const sCalf = makeShinProfile(L.rCalf, L.rCalf * 1.08, 0.026 * S);
    const sTop = makeShinProfile(L.rTop, L.rTop * 1.06, 0.022 * S);

    const shinGeo = makeLoftSurface(
        [[0, 0.024 * S, 0], [0, L.shinH * 0.34, 0], [0, L.shinH * 0.70, 0], [0, L.shinH, 0]],
        [
            { t: 0.0, profile: sAnkle },
            { t: 0.34, profile: sLower },
            { t: 0.70, profile: sCalf },
            { t: 1.0, profile: sTop }
        ],
        { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );

    const linerGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rAnkle * 0.86, 0.008 * S],
        [L.rAnkle * 0.92, 0.055 * S],
        [L.rCalf * 0.88, L.shinH * 0.68],
        [L.rTop * 0.88, L.shinH + 0.020 * S],
        [0, L.shinH + 0.020 * S]
    ], 16);

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet * 0.88, L.rRivet * 0.65],
        [0, L.rRivet * 0.95]
    ], 8);

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rHinge, -0.022 * S],
        [L.rHinge * 1.08, 0],
        [L.rHinge, 0.022 * S],
        [0, 0.022 * S]
    ], 10);

    const spurWheelGeo = makeBeveledExtrude(
        makeCogPoints(8, L.rSpur, L.rSpur * 0.50, 0.42),
        0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 }
    );

    const makeWingPts = (sgn) => [
        [0, -0.042 * S],
        [sgn * 0.055 * S, -0.058 * S],
        [sgn * 0.095 * S, -0.022 * S],
        [sgn * 0.102 * S, 0.026 * S],
        [sgn * 0.064 * S, 0.062 * S],
        [0, 0.046 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const greaveRoot = markNamedPart(makeGroup(`greave_${side}`));
        greaveRoot.position.set(sgn * L.stanceHalfX, 0, 0);
        animGroup.add(greaveRoot);

        // Inner quilted gambeson liner + rolled ankle base cuff
        const linerMesh = makeMesh(`greave_liner_${side}`, linerGeo, matLiner);
        greaveRoot.add(linerMesh);

        const ankleBase = makeMesh(`ankle_collar_${side}`, makeLatheProfile([
            [0, 0],
            [L.rAnkle * 1.12, 0],
            [L.rAnkle * 1.16, 0.018 * S],
            [L.rAnkle * 1.04, 0.036 * S],
            [0, 0.036 * S]
        ], 16), matTrim);
        greaveRoot.add(ankleBase);

        // Primary contoured iron shin cannon
        const shinMesh = markNamedPart(makeMesh(`shin_cannon_${side}`, shinGeo, matPlate));
        greaveRoot.add(shinMesh);

        // Upper rolled steel trim collar
        const topTrimRing = makeMesh(`shin_top_rim_${side}`, makeLatheProfile([
            [0, L.shinH - 0.016 * S],
            [L.rTop * 1.12, L.shinH - 0.016 * S],
            [L.rTop * 1.16, L.shinH],
            [L.rTop * 1.06, L.shinH + 0.014 * S],
            [0, L.shinH + 0.014 * S]
        ], 16), matTrim);
        greaveRoot.add(topTrimRing);

        // Sculpted anterior shin keel ridge + twin flanking flutes
        const keelTube = makeMesh(`shin_keel_${side}`, makeTaperedTube([
            [0, 0.045 * S, L.rAnkle * 1.12],
            [0, L.shinH * 0.45, L.rCalf * 1.18],
            [0, L.shinH - 0.022 * S, L.rTop * 1.14]
        ], [0.012 * S, 0.016 * S, 0.013 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim);
        greaveRoot.add(keelTube);

        for (const fSgn of [-1, 1]) {
            const flute = makeMesh(`shin_flute_${side}_${fSgn > 0 ? 'o' : 'i'}`, makeTaperedTube([
                [fSgn * 0.036 * S, 0.075 * S, L.rAnkle * 0.96],
                [fSgn * 0.048 * S, L.shinH * 0.52, L.rCalf * 0.98],
                [fSgn * 0.042 * S, L.shinH - 0.042 * S, L.rTop * 0.96]
            ], [0.005 * S, 0.008 * S, 0.005 * S], 8, 6), matBrass);
            greaveRoot.add(flute);
        }

        // Front heraldic escutcheon boss + circular guild decal
        const badgeHost = makeMesh(`shin_crest_boss_${side}`, makeRoundedBox(0.062 * S, 0.062 * S, 0.018 * S, 0.008 * S, 2, 2.4), matBrass);
        badgeHost.position.set(0, L.shinH * 0.66, L.rCalf * 1.14);
        greaveRoot.add(badgeHost);
        mountSurfaceDecal(`greave_crest_decal_${side}`, badgeHost, matCrestDecal, [0.052 * S, 0.052 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Outer-lateral brass hinge knuckles
        for (const [hIdx, hy] of [L.shinH * 0.28, L.shinH * 0.72].entries()) {
            const knuckle = makeMesh(`hinge_knuckle_${side}_${hIdx}`, hingeBarrelGeo, matBrass);
            knuckle.position.set(sgn * (L.rCalf + 0.006 * S), hy, -0.006 * S);
            greaveRoot.add(knuckle);
        }

        // Hinged rear calf demi-greave (opens outward via openAmount)
        const calfPivot = markNamedPart(mountPivotAtLocal(`calf_flap_${side}_pivot`, greaveRoot, [sgn * (L.rCalf + 0.006 * S), L.shinH * 0.50, -0.006 * S], {
            role: 'hinged_calf_plate', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-85, 0] } : { y: [0, 85] },
            defaultOpenRatio: openAmount
        }));
        const calfOpenAngle = (side === 'l' ? -1 : 1) * openAmount * (72 * Math.PI / 180);
        const calfOffset = makeOffsetGroup(calfPivot, `calf_flap_${side}_offset`, { rot: [0, calfOpenAngle, 0] });

        const calfShell = makeMesh(`calf_plate_${side}`, makeCurvedPatch(L.rCalf * 1.95, L.shinH * 0.76, L.plateThick, 0.065 * S, 0.012 * S, { segX: 10, segY: 8 }), matPlate);
        calfShell.position.set(-sgn * (L.rCalf + 0.004 * S), 0, -L.rCalf * 0.92);
        calfShell.rotation.y = Math.PI;
        calfOffset.add(calfShell);

        // Twin rear leather straps + brass buckles on hinged calf plate
        for (const [sIdx, sy] of [-L.shinH * 0.22, L.shinH * 0.22].entries()) {
            const strap = makeMesh(`calf_strap_${side}_${sIdx}`, makeTaperedTube([
                [-sgn * 0.008 * S, sy, -0.006 * S],
                [-sgn * (L.rCalf * 0.65), sy, -L.rCalf * 1.06],
                [-sgn * (L.rCalf * 1.55), sy, -L.rCalf * 0.94],
                [-sgn * (L.rCalf * 2.02), sy, -0.008 * S]
            ], [0.011 * S, 0.011 * S, 0.011 * S, 0.010 * S], 12, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] }), matLeather);
            calfOffset.add(strap);

            const buckle = makeMesh(`calf_buckle_${side}_${sIdx}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBrass);
            buckle.position.set(-sgn * (L.rCalf * 1.88), sy, -L.rCalf * 0.55);
            buckle.rotation.y = sgn * 0.52;
            calfOffset.add(buckle);
        }

        // Articulated hinged knee cop (poleyn)
        const kneePivot = markNamedPart(mountPivotAtLocal(`knee_cop_${side}_pivot`, greaveRoot, [0, L.kneeY, 0.016 * S], {
            role: 'knee_poleyn', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-40, 25] },
            defaultOpenRatio: openAmount
        }));
        const kneeOffset = makeOffsetGroup(kneePivot, `knee_cop_${side}_offset`, { rot: [-openAmount * 0.32, 0, 0] });

        const poleynDome = markNamedPart(makeMesh(`poleyn_dome_${side}`, makeCurvedPatch(L.kneeW, L.kneeH, L.plateThick * 1.15, 0.052 * S, 0.036 * S, { segX: 10, segY: 8, oval: 0.55 }), matPlate));
        poleynDome.position.set(0, 0.032 * S, L.rTop * 1.05);
        kneeOffset.add(poleynDome);

        const poleynKeel = makeMesh(`poleyn_keel_${side}`, makeRoundedBox(0.024 * S, L.kneeH * 0.92, 0.026 * S, 0.008 * S, 2, 2.5), matTrim);
        poleynKeel.position.set(0, 0.034 * S, L.rTop * 1.18);
        kneeOffset.add(poleynKeel);

        // Two overlapping articulated knee lames bridging to shin
        for (let lIdx = 0; lIdx < 2; lIdx++) {
            const lame = makeMesh(`knee_lame_${side}_${lIdx}`, makeCurvedPatch(L.kneeW * (0.94 - lIdx * 0.06), 0.036 * S, 0.011 * S, 0.044 * S, 0.006 * S, { segX: 8, segY: 4 }), lIdx === 0 ? matTrim : matPlate);
            lame.position.set(0, -0.026 * S - lIdx * 0.024 * S, L.rTop * (1.06 + lIdx * 0.04));
            kneeOffset.add(lame);
        }

        // Scalloped lateral Gothic knee fan wing
        const fanWing = makeMesh(`knee_fan_wing_${side}`, makeBeveledExtrude(makeWingPts(sgn), 0.015 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), matTrim);
        fanWing.position.set(sgn * (L.rTop * 0.88), 0.034 * S, 0.020 * S);
        fanWing.rotation.y = sgn * 0.42;
        kneeOffset.add(fanWing);

        // Chunky brass rivets on knee dome & fan wing
        for (const [rIdx, [rx, ry, rz]] of [
            [sgn * 0.048 * S, 0.072 * S, L.rTop * 0.96],
            [-sgn * 0.048 * S, 0.072 * S, L.rTop * 0.96],
            [sgn * (L.rTop * 1.48), 0.034 * S, -0.002 * S]
        ].entries()) {
            const rv = makeMesh(`knee_rivet_${side}_${rIdx}`, rivetGeo, matBrass);
            rv.position.set(rx, ry, rz);
            rv.rotation.x = Math.PI * 0.5;
            kneeOffset.add(rv);
        }

        // Optional rune core crystal boss on poleyn
        if (hasRuneCore) {
            const bezel = makeMesh(`knee_rune_bezel_${side}`, makeLatheProfile([
                [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
            ], 12), matBrass);
            bezel.position.set(0, 0.038 * S, L.rTop * 1.24);
            bezel.rotation.x = Math.PI * 0.5;
            kneeOffset.add(bezel);

            if (side === 'l') {
                const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', kneeOffset, [0, 0.038 * S, L.rTop * 1.38], {
                    role: 'energy_core', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
                }));
                corePivot.add(makeMesh('knee_rune_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false));
            } else {
                const gemR = makeMesh('knee_rune_gem_r', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false);
                gemR.position.set(0, 0.038 * S, L.rTop * 1.38);
                kneeOffset.add(gemR);
            }
        }

        // Optional articulated instep sabaton lames + rear forged heel spur
        if (hasSabatonSpurs) {
            for (let i = 0; i < 3; i++) {
                const instepLame = makeMesh(`instep_lame_${side}_${i}`, makeCurvedPatch((0.118 - i * 0.012) * S, 0.034 * S, 0.010 * S, 0.032 * S, 0.008 * S, { segX: 8, segY: 4 }), i === 1 ? matTrim : matPlate);
                instepLame.position.set(0, (0.044 - i * 0.013) * S, L.rAnkle * 1.15 + i * 0.028 * S);
                instepLame.rotation.x = -0.68 - i * 0.14;
                greaveRoot.add(instepLame);
            }

            const spurYoke = makeMesh(`heel_spur_yoke_${side}`, makeTaperedTube([
                [0.044 * S, 0.026 * S, -L.rAnkle * 0.65],
                [0, 0.026 * S, -L.rAnkle * 1.38],
                [-0.044 * S, 0.026 * S, -L.rAnkle * 0.65]
            ], [0.008 * S, 0.010 * S, 0.008 * S], 10, 6), matTrim);
            const spurNeck = makeMesh(`heel_spur_neck_${side}`, makeTaperedTube([
                [0, 0.026 * S, -L.rAnkle * 1.30],
                [0, 0.028 * S, -L.rAnkle * 1.88]
            ], [0.009 * S, 0.006 * S], 6, 6), matTrim);
            const spurRowel = makeMesh(`heel_spur_rowel_${side}`, spurWheelGeo, matBrass);
            spurRowel.position.set(0, 0.028 * S, -L.rAnkle * 1.98);
            greaveRoot.add(spurYoke, spurNeck, spurRowel);
        }

        // Asymmetric hero narrative accents
        if (side === 'l') {
            const repairStrap = makeMesh('left_shin_repair_strap', makeTaperedTube([
                [-L.rCalf * 0.88, L.shinH * 0.42, 0.015 * S],
                [0, L.shinH * 0.36, L.rCalf * 1.18],
                [L.rCalf * 0.90, L.shinH * 0.44, 0.015 * S]
            ], [0.009 * S, 0.010 * S, 0.009 * S], 10, 6, { profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1] }), matLeather);
            greaveRoot.add(repairStrap);
        } else {
            const sealTag = makeMesh('right_knee_wax_seal', makeRoundedBox(0.026 * S, 0.046 * S, 0.008 * S, 0.003 * S, 2, 2.2), matLeather);
            sealTag.position.set(-L.rTop * 1.32, -0.018 * S, 0.006 * S);
            sealTag.rotation.z = 0.14;
            const sealDrop = makeMesh('right_knee_seal_disc', rivetGeo, matBrass);
            sealDrop.position.set(-L.rTop * 1.30, 0.002 * S, 0.011 * S);
            sealDrop.rotation.x = Math.PI * 0.5;
            kneeOffset.add(sealTag, sealDrop);
        }

        // Analytical colliders per greave + articulated knee cop
        addCollider({
            name: `col_greave_${side}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.stanceHalfX, L.shinH * 0.5, 0],
            halfExtents: [L.rCalf * 1.18, L.shinH * 0.5, L.rCalf * 1.24],
            layer: 'equipment'
        });
        addCollider({
            name: `col_knee_cop_${side}`, type: 'box', parentNode: kneePivot,
            center: [sgn * 0.02 * S, 0.032 * S, L.rTop * 0.95],
            halfExtents: [L.kneeW * 0.62, L.kneeH * 0.52, 0.055 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });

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