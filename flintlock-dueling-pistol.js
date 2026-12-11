// Asset: flintlock_dueling_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi historical flintlock dueling pistol with articulated hammer, frizzen, and trigger pivots.
// Strict +Z muzzle corridor, grip-center at [0,0,0], walnut stock, octagonal-to-round swamped barrel, gilded brass hardware.

export const meta = {
    id: 'flintlock_dueling_pistol',
    name: 'Flintlock Dueling Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'flintlock_action', 'trigger_pull'],
    sceneTags: ['weapon', 'pistol', 'flintlock', 'dueling', 'historical', 'pirate', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_gilded', options: ['royal_gilded', 'naval_brass', 'duelist_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        hasRamrod: { type: 'boolean', group: 'structure', default: true },
        hasOrnateGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gilded Duelist', values: { finish: 'royal_gilded', accentColor: '', barrelLength: 0.36, hasRamrod: true, hasOrnateGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Boarding Pocket Pistol', values: { finish: 'naval_brass', accentColor: '', barrelLength: 0.26, hasRamrod: false, hasOrnateGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Cavalry Pistol', values: { finish: 'royal_gilded', accentColor: '', barrelLength: 0.48, hasRamrod: true, hasOrnateGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Primed Duelist', values: { finish: 'duelist_ebony', accentColor: '#FF9E2C', barrelLength: 0.38, hasRamrod: true, hasOrnateGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Officer Match Piece', values: { finish: 'duelist_ebony', accentColor: '#00E5FF', barrelLength: 0.32, hasRamrod: false, hasOrnateGuard: true, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['duelist_rapier', 'pirate_captain_hat', 'powder_horn_flask', 'antique_dueling_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_gilded', 'naval_brass', 'duelist_ebony'], 'royal_gilded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.26, 0.48, 0.36);
    const hasRamrod = options.hasRamrod !== undefined ? Boolean(options.hasRamrod) : true;
    const hasOrnateGuard = options.hasOrnateGuard !== undefined ? Boolean(options.hasOrnateGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, hasRamrod, hasOrnateGuard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'royal_gilded' ? 'legendary' : 'epic' });

    const PALETTES = {
        royal_gilded: { wood: '#7C4B27', gripInlay: '#4E2E18', steel: '#B6C2CE', iron: '#353C46', brass: '#D8A64A', flint: '#5D636C', ember: '#FF9E2C' },
        naval_brass: { wood: '#8E5B32', gripInlay: '#5A3A22', steel: '#9AA8B6', iron: '#3A414A', brass: '#C9953B', flint: '#686E78', ember: '#FF8A3D' },
        duelist_ebony: { wood: '#3E2B22', gripInlay: '#261C18', steel: '#C2CEDB', iron: '#2A3038', brass: '#C7B07A', flint: '#545B64', ember: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_gilded;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        breechZ: 0.045 * S,
        muzzleZ: (0.045 + barrelLength) * S,
        forestockEndZ: (0.045 + barrelLength - 0.048) * S,
        barrelY: 0.092 * S,
        rBreech: 0.025 * S,
        rMid: 0.019 * S,
        rMuzzle: 0.0225 * S,
        rBore: 0.0115 * S,
        stockHalfW: 0.024 * S,
        lockX: -0.025 * S,
        lockY: 0.072 * S,
        lockZ: 0.092 * S,
        sideplateX: 0.025 * S,
        triggerPivotY: 0.044 * S,
        triggerZ: 0.068 * S,
        rRamrod: 0.0068 * S,
        rPipe: 0.0115 * S,
        rButt: 0.032 * S,
        rScrew: 0.0065 * S,
        hasRamrod,
        hasOrnateGuard
    });

    const matWood = makeMat('mat_pistol_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matGripInlay = makeMat('mat_pistol_grip_inlay', 'secondary_trim', { color: pal.gripInlay, roughness: 0.80, metalness: 0.02, microKind: 'knurled_grip' });
    const matSteel = makeMat('mat_pistol_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_pistol_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_pistol_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.92 });
    const matFlint = makeMat('mat_pistol_flint', 'stone_mineral', { color: pal.flint, roughness: 0.86, metalness: 0.04, microKind: 'stone' });
    const matEmber = makeMat('mat_pistol_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_gilded;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_pistol_wood) matByName.mat_pistol_wood.color.set(p.wood);
        if (matByName.mat_pistol_grip_inlay) matByName.mat_pistol_grip_inlay.color.set(p.gripInlay);
        if (matByName.mat_pistol_steel) matByName.mat_pistol_steel.color.set(p.steel);
        if (matByName.mat_pistol_iron) matByName.mat_pistol_iron.color.set(p.iron);
        if (matByName.mat_pistol_brass) matByName.mat_pistol_brass.color.set(p.brass);
        if (matByName.mat_pistol_flint) matByName.mat_pistol_flint.color.set(p.flint);
        if (matByName.mat_pistol_ember) {
            matByName.mat_pistol_ember.color.set(g);
            setDayEmissive(matByName.mat_pistol_ember, g, 0.25);
            setNightEmissive(matByName.mat_pistol_ember, g, 1.55);
        }
    });

    // Helper profiles for octagonal-to-round barrel loft (top-level buildAsset scope)
    const octPts = [];
    const roundPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a), Math.sin(a)]);
    }
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        roundPts.push([Math.cos(a) * 0.96, Math.sin(a) * 0.96]);
    }

    // 1. Curved ergonomic walnut grip (centered cleanly through [0, 0, 0])
    const gripPath = [
        [0, -0.102 * S, -0.092 * S],
        [0, -0.058 * S, -0.042 * S],
        [0, 0.0, 0.0],
        [0, 0.048 * S, 0.022 * S],
        [0, 0.072 * S, 0.056 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        gripPath,
        [0.029 * S, 0.025 * S, 0.021 * S, 0.022 * S, 0.025 * S],
        18,
        12,
        { profile: 'round', aspect: 1.28, normalHint: [0, 0, 1], capEnds: true }
    ), 0.08);
    const gripMesh = markNamedPart(makeMesh('pistol_wood_grip', gripGeo, matWood));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Checkered grip side inlays (+X left, -X right)
    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.088 * S, 0.036 * S, 0.004 * S, 2, 2.35), 0.06);
    for (const sx of [-1, 1]) {
        const inlay = makeMesh(`grip_checkering_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matGripInlay);
        inlay.position.set(sx * 0.0175 * S, -0.016 * S, -0.014 * S);
        inlay.rotation.set(-0.62, 0, 0);
        animGroup.add(inlay);
    }
    inlayGeo.dispose();

    // Sculpted bulbous brass bird's-head buttcap pommel
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [0.014 * S, -0.034 * S],
        [0.022 * S, -0.024 * S],
        [L.rButt, -0.008 * S],
        [L.rButt * 1.04, 0.010 * S],
        [L.rButt * 0.92, 0.026 * S],
        [0, 0.028 * S]
    ], 16), 0.14);
    const buttCap = markNamedPart(makeMesh('pistol_buttcap_pommel', buttGeo, matBrass));
    buttCap.position.set(0, -0.104 * S, -0.094 * S);
    buttCap.rotation.set(-0.76, 0, 0);
    animGroup.add(buttCap);
    buttGeo.dispose();

    // Buttcap side tang ears embedding up into the grip heel
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.048 * S, 0.020 * S, 0.003 * S, 2, 2.4), 0.10);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`buttcap_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBrass);
        ear.position.set(sx * 0.025 * S, -0.084 * S, -0.072 * S);
        ear.rotation.set(-0.68, 0, 0);
        animGroup.add(ear);
    }
    earGeo.dispose();

    // Wrist thumb escutcheon medallion + engraved crest decal
    const escutcheonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [0.015 * S, -0.006 * S],
        [0.017 * S, 0.002 * S],
        [0.014 * S, 0.006 * S],
        [0, 0.006 * S]
    ], 14, [1.0, 1.0, 1.35]), 0.12);
    const escutcheon = markNamedPart(makeMesh('pistol_wrist_escutcheon', escutcheonGeo, matBrass));
    escutcheon.position.set(0, 0.068 * S, 0.008 * S);
    escutcheon.rotation.set(0.42, 0, 0);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const escutcheonDecalMat = makeCanvasDecal('mat_pistol_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = emberHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XVII', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('wrist_crest_decal', escutcheon, escutcheonDecalMat, [0.024 * S, 0.024 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: escutcheon
    });

    // 2. Sculpted walnut forestock body running from breech to nosecap
    const foreLen = L.forestockEndZ - 0.028 * S;
    const forePts = [
        [0.028 * S, 0.046 * S],
        [0.068 * S, 0.040 * S],
        [0.145 * S, 0.052 * S],
        [L.forestockEndZ, 0.064 * S],
        [L.forestockEndZ, 0.088 * S],
        [0.048 * S, 0.092 * S],
        [0.028 * S, 0.084 * S]
    ];
    const forestockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forePts, L.stockHalfW * 2.0, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.08);
    const forestock = markNamedPart(makeMesh('pistol_forestock', forestockGeo, matWood));
    animGroup.add(forestock);
    forestockGeo.dispose();

    // Flared brass forestock nosecap
    const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockHalfW * 2.12, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.45), 0.14);
    const noseCap = markNamedPart(makeMesh('pistol_forestock_nosecap', noseCapGeo, matBrass));
    noseCap.position.set(0, 0.074 * S, L.forestockEndZ + 0.006 * S);
    animGroup.add(noseCap);
    noseCapGeo.dispose();

    // Decorative brass barrel retention bands & keys
    const bandZ1 = L.breechZ + L.barrelLen * 0.42;
    const bandZ2 = L.breechZ + L.barrelLen * 0.72;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockHalfW * 2.18, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
    for (const [idx, bz] of [bandZ1, bandZ2].entries()) {
        const band = makeMesh(`barrel_retention_band_${idx + 1}`, bandGeo, matBrass);
        band.position.set(0, 0.084 * S, bz);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // 3. Octagonal-to-round swamped steel barrel (strict +Z bore corridor)
    const barrelPath = [
        [0, L.barrelY, L.breechZ],
        [0, L.barrelY, L.breechZ + L.barrelLen * 0.36],
        [0, L.barrelY, L.breechZ + L.barrelLen * 0.42],
        [0, L.barrelY, L.breechZ + L.barrelLen * 0.86],
        [0, L.barrelY, L.muzzleZ]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLoftSurface(barrelPath, [
        { t: 0.0, profile: octPts, scaleX: L.rBreech, scaleY: L.rBreech },
        { t: 0.36, profile: octPts, scaleX: L.rBreech * 0.88, scaleY: L.rBreech * 0.88 },
        { t: 0.42, profile: roundPts, scaleX: L.rMid * 1.04, scaleY: L.rMid * 1.04 },
        { t: 0.86, profile: roundPts, scaleX: L.rMid * 0.96, scaleY: L.rMid * 0.96 },
        { t: 1.0, profile: roundPts, scaleX: L.rMuzzle, scaleY: L.rMuzzle }
    ], { tubularSeg: 24, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }), 0.14);
    const barrelMesh = markNamedPart(makeMesh('pistol_octagonal_barrel', barrelGeo, matSteel));
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Raised gilded wedding-band collar at octagonal-to-round transition
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rBreech * 0.96, -0.012 * S],
        [L.rBreech * 1.02, 0.0],
        [L.rBreech * 0.96, 0.012 * S],
        [0, 0.012 * S]
    ], 16), 0.14);
    const barrelCollar = markNamedPart(makeMesh('barrel_wedding_collar', collarGeo, matBrass));
    barrelCollar.position.set(0, L.barrelY, L.breechZ + L.barrelLen * 0.39);
    barrelCollar.rotation.set(Math.PI * 0.5, 0, 0);
    animGroup.add(barrelCollar);
    collarGeo.dispose();

    // Recessed dark bore cavity at muzzle face (strictly <= muzzleZ)
    const muzzleCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBore, -0.018 * S],
        [L.rMuzzle * 1.08, -0.018 * S],
        [L.rMuzzle * 1.12, -0.004 * S],
        [L.rMuzzle * 0.98, 0.004 * S],
        [L.rBore, 0.004 * S],
        [L.rBore, -0.018 * S]
    ], 16), 0.12);
    const muzzleCrown = markNamedPart(makeMesh('barrel_muzzle_crown', muzzleCrownGeo, matSteel));
    muzzleCrown.position.set(0, L.barrelY, L.muzzleZ - 0.004 * S);
    muzzleCrown.rotation.set(Math.PI * 0.5, 0, 0);
    animGroup.add(muzzleCrown);
    muzzleCrownGeo.dispose();

    const borePlugGeo = makeLatheProfile([
        [0, -0.036 * S],
        [L.rBore * 0.98, -0.036 * S],
        [L.rBore * 0.98, -0.002 * S],
        [0, -0.002 * S]
    ], 12);
    const borePlug = makeMesh('barrel_bore_cavity', borePlugGeo, matIron, false);
    borePlug.position.set(0, L.barrelY, L.muzzleZ - 0.006 * S);
    borePlug.rotation.set(Math.PI * 0.5, 0, 0);
    animGroup.add(borePlug);
    borePlugGeo.dispose();

    // Breech tang & rear notch sight
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.056 * S, 0.004 * S, 2, 2.4), 0.12);
    const breechTang = markNamedPart(makeMesh('barrel_breech_tang', tangGeo, matSteel));
    breechTang.position.set(0, L.barrelY + 0.018 * S, L.breechZ - 0.012 * S);
    breechTang.rotation.set(0.18, 0, 0);
    animGroup.add(breechTang);
    tangGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.012 * S, 0.012 * S, 0.002 * S, 2, 2.3), 0.12);
    const rearSight = makeMesh('sight_rear_notch', rearSightGeo, matBrass);
    rearSight.position.set(0, L.barrelY + L.rBreech + 0.003 * S, L.breechZ + 0.014 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    // Front brass barleycorn sight (strictly above bore, behind muzzleZ)
    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0.012 * S, 0], [0.005 * S, 0.015 * S], [-0.006 * S, 0.012 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const frontSight = markNamedPart(makeMesh('sight_front_barleycorn', frontSightGeo, matBrass));
    frontSight.position.set(0, L.barrelY + L.rMuzzle - 0.004 * S, L.muzzleZ - 0.024 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    // 4. Right-side (-X) Flintlock Lockplate, Flash Pan, Hammer, and Frizzen
    const lockPts = [
        [-0.052 * S, -0.016 * S],
        [0.012 * S, -0.022 * S],
        [0.064 * S, -0.012 * S],
        [0.072 * S, 0.006 * S],
        [0.044 * S, 0.018 * S],
        [-0.022 * S, 0.016 * S],
        [-0.056 * S, 0.004 * S]
    ];
    const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.012 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const lockPlate = markNamedPart(makeMesh('flintlock_lockplate', lockPlateGeo, matSteel));
    lockPlate.position.set(L.lockX, L.lockY, L.lockZ);
    animGroup.add(lockPlate);
    lockPlateGeo.dispose();

    // Flash pan with recessed priming trough & localized nightMode ember
    const panGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.020 * S, 0.016 * S, 0.026 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '+y' }), 0.12);
    const flashPan = markNamedPart(makeMesh('flintlock_flash_pan', panGeo, matBrass));
    flashPan.position.set(L.lockX - 0.011 * S, L.lockY + 0.012 * S, L.lockZ + 0.018 * S);
    animGroup.add(flashPan);
    panGeo.dispose();

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 1));
    const panEmber = markNamedPart(makeMesh('flintlock_pan_ember', emberGeo, matEmber, false));
    panEmber.position.set(L.lockX - 0.011 * S, L.lockY + 0.017 * S, L.lockZ + 0.018 * S);
    panEmber.scale.set(0.85, 0.55, 1.15);
    animGroup.add(panEmber);
    emberGeo.dispose();

    // Articulated Hammer / Cock Pivot (zeroed rest pose, X-axis strike)
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [L.lockX - 0.010 * S, L.lockY + 0.002 * S, L.lockZ - 0.018 * S], {
        role: 'flintlock_hammer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 18] }
    }));
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.012 * S],
        [0.010 * S, -0.010 * S],
        [0.006 * S, 0.018 * S],
        [-0.012 * S, 0.036 * S],
        [-0.004 * S, 0.056 * S],
        [0.014 * S, 0.052 * S],
        [0.022 * S, 0.038 * S],
        [-0.002 * S, 0.030 * S],
        [-0.016 * S, 0.014 * S]
    ], 0.011 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const hammerBody = makeMesh('flintlock_hammer_cock', hammerGeo, matSteel);
    hammerPivot.add(hammerBody);
    hammerGeo.dispose();

    // Clamped flint stone & brass jaw screw inside hammer jaws
    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.014 * S, 0.010 * S, 0.022 * S, 0.002 * S, 1, 2.2)), 0.12);
    const flintStone = makeMesh('flintlock_flint_stone', flintGeo, matFlint);
    flintStone.position.set(0, 0.044 * S, 0.014 * S);
    flintStone.rotation.set(0.24, 0, 0);
    hammerPivot.add(flintStone);
    flintGeo.dispose();

    const jawScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.004 * S, 0],
        [0.004 * S, 0.016 * S],
        [0.009 * S, 0.019 * S],
        [0.009 * S, 0.026 * S],
        [0, 0.028 * S]
    ], 10), 0.14);
    const jawScrew = makeMesh('hammer_jaw_screw', jawScrewGeo, matBrass);
    jawScrew.position.set(0, 0.046 * S, 0.006 * S);
    hammerPivot.add(jawScrew);
    jawScrewGeo.dispose();

    // Articulated Frizzen / Striker Pivot (zeroed rest pose, flips forward +X)
    const frizzenPivot = markNamedPart(mountPivotAtLocal('frizzen_pivot', animGroup, [L.lockX - 0.011 * S, L.lockY + 0.010 * S, L.lockZ + 0.032 * S], {
        role: 'flintlock_frizzen', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 65] }
    }));
    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.002 * S],
        [0.006 * S, 0.002 * S],
        [0.010 * S, 0.014 * S],
        [0.002 * S, 0.042 * S],
        [-0.008 * S, 0.040 * S],
        [-0.004 * S, 0.012 * S],
        [-0.022 * S, 0.010 * S]
    ], 0.013 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    frizzenPivot.add(makeMesh('flintlock_frizzen_striker', frizzenGeo, matSteel));
    frizzenGeo.dispose();

    // External frizzen V-spring on lockplate
    const springGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [L.lockX - 0.010 * S, L.lockY + 0.006 * S, L.lockZ + 0.034 * S],
        [L.lockX - 0.010 * S, L.lockY - 0.004 * S, L.lockZ + 0.060 * S],
        [L.lockX - 0.010 * S, L.lockY - 0.012 * S, L.lockZ + 0.024 * S]
    ], [0.004 * S, 0.0045 * S, 0.0035 * S], 10, 6, { profile: 'strap', aspect: 0.45, capEnds: true }), 0.10);
    animGroup.add(makeMesh('flintlock_frizzen_spring', springGeo, matIron));
    springGeo.dispose();

    // 5. Left-side (+X) Sculpted Counter-Lock Sideplate & Engraved Heraldic Decal (rich back_34 view)
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.012 * S],
        [0.008 * S, -0.018 * S],
        [0.056 * S, -0.008 * S],
        [0.058 * S, 0.010 * S],
        [0.014 * S, 0.016 * S],
        [-0.046 * S, 0.010 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const sidePlate = markNamedPart(makeMesh('pistol_left_sideplate', sidePlateGeo, matBrass));
    sidePlate.position.set(L.sideplateX, L.lockY, L.lockZ - 0.004 * S);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const sideDecalMat = makeCanvasDecal('mat_pistol_sideplate_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL ARMORY', w * 0.5, h * 0.5, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.36 });
    mountSurfaceDecal('sideplate_maker_decal', sidePlate, sideDecalMat, [0.068 * S, 0.018 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Domed brass lock screws on both sides
    const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, dz] of [-0.032 * S, 0.036 * S].entries()) {
            const scr = makeMesh(`lock_screw_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, screwGeo, matBrass);
            scr.position.set(sx * (L.stockHalfW + 0.006 * S), L.lockY, L.lockZ + dz);
            scr.scale.set(0.55, 1.0, 1.0);
            animGroup.add(scr);
        }
    }
    screwGeo.dispose();

    // 6. Articulated Trigger & Sculpted Swept Brass Trigger Guard
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.triggerPivotY, L.triggerZ], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.004 * S, 0.004 * S],
        [0.006 * S, 0.004 * S],
        [0.004 * S, -0.018 * S],
        [-0.008 * S, -0.034 * S],
        [-0.014 * S, -0.030 * S],
        [-0.004 * S, -0.014 * S]
    ], 0.007 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('pistol_trigger_blade', triggerGeo, matIron));
    triggerGeo.dispose();

    // Swept brass trigger guard bow
    const guardBowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, 0.044 * S, 0.022 * S],
        [0, 0.012 * S, 0.034 * S],
        [0, -0.004 * S, 0.072 * S],
        [0, 0.014 * S, 0.114 * S],
        [0, 0.048 * S, 0.132 * S]
    ], [0.008 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S], 18, 8, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
    }), 0.14);
    const guardBow = markNamedPart(makeMesh('pistol_trigger_guard', guardBowGeo, matBrass));
    animGroup.add(guardBow);
    guardBowGeo.dispose();

    if (L.hasOrnateGuard) {
        // Ornate acorn front finial & rear grip tang spur
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.020 * S],
            [0.009 * S, -0.014 * S],
            [0.011 * S, 0.004 * S],
            [0.006 * S, 0.018 * S],
            [0, 0.024 * S]
        ], 10), 0.14);
        const frontFinial = markNamedPart(makeMesh('guard_ornate_finial', finialGeo, matBrass));
        frontFinial.position.set(0, 0.048 * S, 0.148 * S);
        frontFinial.rotation.set(Math.PI * 0.5, 0, 0);
        animGroup.add(frontFinial);
        finialGeo.dispose();

        const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.4), 0.12);
        const rearSpur = markNamedPart(makeMesh('guard_rear_tang_spur', spurGeo, matBrass));
        rearSpur.position.set(0, 0.034 * S, 0.016 * S);
        rearSpur.rotation.set(-0.55, 0, 0);
        animGroup.add(rearSpur);
        spurGeo.dispose();
    }

    // 7. Under-barrel Ramrod & Brass Thimble Pipes (toggled by hasRamrod)
    if (L.hasRamrod) {
        const ramrodLen = L.forestockEndZ - 0.145 * S;
        const ramrodEndZ = L.muzzleZ - 0.012 * S;
        const ramrodStartZ = ramrodEndZ - ramrodLen;
        const ramrodY = 0.056 * S;

        const ramrodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rRamrod * 0.85, 0],
            [L.rRamrod, ramrodLen * 0.86],
            [L.rRamrod * 1.18, ramrodLen],
            [0, ramrodLen]
        ], 10), 0.06);
        const ramrod = markNamedPart(makeMesh('pistol_wooden_ramrod', ramrodGeo, matWood));
        ramrod.position.set(0, ramrodY, ramrodStartZ);
        ramrod.rotation.set(Math.PI * 0.5, 0, 0);
        animGroup.add(ramrod);
        ramrodGeo.dispose();

        const ramTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [L.rRamrod * 1.24, -0.012 * S],
            [L.rRamrod * 1.42, 0.008 * S],
            [L.rRamrod * 1.15, 0.014 * S],
            [0, 0.014 * S]
        ], 12), 0.14);
        const ramTip = makeMesh('ramrod_brass_tip', ramTipGeo, matBrass);
        ramTip.position.set(0, ramrodY, ramrodEndZ - 0.006 * S);
        ramTip.rotation.set(Math.PI * 0.5, 0, 0);
        animGroup.add(ramTip);
        ramTipGeo.dispose();

        const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S],
            [L.rPipe, -0.018 * S],
            [L.rPipe * 1.16, -0.012 * S],
            [L.rPipe * 0.96, 0],
            [L.rPipe * 1.16, 0.012 * S],
            [L.rPipe, 0.018 * S],
            [0, 0.018 * S]
        ], 12), 0.14);
        for (const [idx, pz] of [ramrodStartZ + ramrodLen * 0.25, ramrodStartZ + ramrodLen * 0.72].entries()) {
            const pipe = markNamedPart(makeMesh(`ramrod_brass_pipe_${idx + 1}`, pipeGeo, matBrass));
            pipe.position.set(0, ramrodY, pz);
            pipe.rotation.set(Math.PI * 0.5, 0, 0);
            animGroup.add(pipe);
        }
        pipeGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider([barrelMesh, forestock], { name: 'col_pistol_barrel', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripMesh, buttCap], { name: 'col_pistol_grip', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}