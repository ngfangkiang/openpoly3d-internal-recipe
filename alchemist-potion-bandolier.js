// Asset: alchemist_potion_bandolier | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Wearable alchemist satchel & diagonal potion bandolier with hinged flap, torso-conformed straps, and glowing vials
// Rig: hinge_mechanism (pack_sway_pivot -> flap_lid_pivot) | Pivot: attach-point (locked)

export const meta = {
    id: 'alchemist_potion_bandolier',
    name: 'Alchemist Potion Bandolier',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'potion_carrier'],
    sceneTags: ['bandolier', 'alchemist', 'potion', 'wearable', 'backpack', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_apothecary', options: ['crimson_apothecary', 'emerald_herbalist', 'arcane_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        vialCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasSideKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Apothecary', values: { colorway: 'crimson_apothecary', strapMode: 'worn', vialCount: 5, hasSideKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Satchel', values: { colorway: 'emerald_herbalist', strapMode: 'tucked', vialCount: 3, hasSideKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Brewer Rig', values: { colorway: 'arcane_cobalt', strapMode: 'worn', vialCount: 6, hasSideKit: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Brew Open', values: { colorway: 'arcane_cobalt', strapMode: 'worn', vialCount: 5, hasSideKit: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Herbalist Tucked Pack', values: { colorway: 'emerald_herbalist', strapMode: 'tucked', vialCount: 4, hasSideKit: true, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alchemist_brewing_table', 'healing_potion_flask', 'mage_wizard_hat', 'leather_adventurer_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_apothecary', 'emerald_herbalist', 'arcane_cobalt'], 'crimson_apothecary');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const vialCount = clampInt(options.vialCount, 3, 6, 5);
    const hasSideKit = options.hasSideKit !== undefined ? Boolean(options.hasSideKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, vialCount, hasSideKit, openAmount, nightMode, scale: S });

    const PALETTES = {
        crimson_apothecary: {
            leather: '#7C482B', darkLeather: '#4A2B18', brass: '#D4A24C', iron: '#3A414A',
            potionHero: '#FF3B6B', potionAlt: '#3B8C5A', lanternCore: '#FF9E2C', sealWax: '#C93B4B'
        },
        emerald_herbalist: {
            leather: '#6A5236', darkLeather: '#3E2E1D', brass: '#C89E4A', iron: '#434B52',
            potionHero: '#3AD478', potionAlt: '#E2A63C', lanternCore: '#FFB347', sealWax: '#2E6F40'
        },
        arcane_cobalt: {
            leather: '#52455E', darkLeather: '#31283B', brass: '#C6B4D6', iron: '#363D49',
            potionHero: '#00E5FF', potionAlt: '#9B5DE5', lanternCore: '#00E5FF', sealWax: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_apothecary;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier || 1,
        buildWidth: roleProfile.hostBuildWidth || 1.0,
        fitClearance: 1.0
    });

    const backClear = Math.max(0.022, clr.backClearZ ?? 0.024);
    const L = strictLayout({
        S,
        vialCount,
        hasSideKit: hasSideKit ? 1 : 0,
        backPadW: 0.28 * S,
        backPadH: 0.34 * S,
        backPadD: 0.026 * S,
        mountPadZ: 0.013 * S,
        strapX: Math.min(0.13 * S, (clr.torsoHalfW ?? 0.15) * 0.84 * S),
        strapTopY: 0.135 * S,
        strapBotY: -0.125 * S,
        swayY: 0.095 * S,
        swayZ: (backClear + 0.016) * S,
        packW: 0.34 * S,
        packH: 0.30 * S,
        packD: 0.15 * S,
        packCenterY: -0.105 * S,
        packCenterZ: 0.088 * S,
        flapThick: 0.022 * S,
        beltTiltRad: 0.18,
        rVial: 0.022 * S,
        rFlask: 0.026 * S,
        rCork: 0.011 * S,
        rRing: 0.018 * S,
        rRivet: 0.0065 * S,
        rScroll: 0.026 * S,
        scrollLen: 0.24 * S,
        rLantern: 0.034 * S,
        lanternH: 0.115 * S
    });

    const matLeather = makeMat('mat_leather_main', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matDarkLeather = makeMat('mat_leather_dark', 'secondary_trim', {
        color: pal.darkLeather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCork = makeMat('mat_cork', 'wood_natural', {
        color: '#B5895A', roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_parchment', 'cloth_accent', {
        color: '#F3E5C8', roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_seal_wax', 'cloth_accent', {
        color: pal.sealWax, roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matPotionHero = makeMat('mat_potion_hero', 'emissive_core', {
        color: pal.potionHero, roughness: 0.14, metalness: 0.08,
        emissive: pal.potionHero, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.potionHero, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.potionHero, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPotionAlt = makeMat('mat_potion_alt', 'cloth_accent', {
        color: pal.potionAlt, roughness: 0.18, metalness: 0.06
    });
    const matLanternGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: pal.lanternCore, roughness: 0.12, metalness: 0.08,
        emissive: pal.lanternCore, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.lanternCore, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.lanternCore, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_alchemist_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E5B95C';
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.10, w * 0.17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.055, cy - h * 0.22, w * 0.11, h * 0.20);
        ctx.fillRect(cx - w * 0.09, cy - h * 0.25, w * 0.18, h * 0.055);

        ctx.fillStyle = '#FF5E7E';
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.11, w * 0.115, 0.15, Math.PI - 0.15);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - w * 0.05, cy + h * 0.05, w * 0.028, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_apothecary;
        if (matByName.mat_leather_main) matByName.mat_leather_main.color.set(p.leather);
        if (matByName.mat_leather_dark) matByName.mat_leather_dark.color.set(p.darkLeather);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
        if (matByName.mat_seal_wax) matByName.mat_seal_wax.color.set(p.sealWax);
        if (matByName.mat_potion_alt) matByName.mat_potion_alt.color.set(p.potionAlt);
        if (matByName.mat_potion_hero) {
            matByName.mat_potion_hero.color.set(p.potionHero);
            setDayEmissive(matByName.mat_potion_hero, p.potionHero, 0.30);
            setNightEmissive(matByName.mat_potion_hero, p.potionHero, 1.45);
        }
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(p.lanternCore);
            setDayEmissive(matByName.mat_lantern_core, p.lanternCore, 0.32);
            setNightEmissive(matByName.mat_lantern_core, p.lanternCore, 1.55);
        }
    });

    // 1. Back Harness Plate & Torso-Conformed Bandolier Straps (on animGroup, mounting face at z = 0)
    const backPad = markNamedPart(makeMesh('back_mount_plate', makeRoundedBox(L.backPadW, L.backPadH, L.backPadD, 0.010 * S, 2, 2.4), matDarkLeather));
    backPad.position.set(0, 0, L.mountPadZ);
    animGroup.add(backPad);

    for (const [idx, by] of [L.strapTopY - 0.025 * S, L.strapBotY + 0.025 * S].entries()) {
        const brace = makeMesh(`back_brace_${idx + 1}`, makeRoundedBox(L.backPadW + 0.014 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4), matIron);
        brace.position.set(0, by, L.backPadD + 0.004 * S);
        animGroup.add(brace);
    }

    const anchorPts = [
        { tag: 'ul', x: -L.strapX, y: L.strapTopY },
        { tag: 'ur', x: L.strapX, y: L.strapTopY },
        { tag: 'll', x: -L.strapX, y: L.strapBotY },
        { tag: 'lr', x: L.strapX, y: L.strapBotY }
    ];
    for (const a of anchorPts) {
        const tab = makeMesh(`harness_tab_${a.tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matLeather);
        tab.position.set(a.x, a.y, L.mountPadZ + 0.008 * S);
        const ring = makeMesh(`harness_ring_${a.tag}`, new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 12), matBrass);
        ring.position.set(a.x, a.y, L.mountPadZ + 0.014 * S);
        const rivet = makeMesh(`harness_rivet_${a.tag}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matBrass);
        rivet.position.set(a.x * 0.85, a.y, L.backPadD + 0.009 * S);
        animGroup.add(tab, ring, rivet);
    }

    if (strapMode === 'worn') {
        const crossStrapGeo = makeTorsoConformedStrap(
            clr,
            [-L.strapX, L.strapTopY, L.mountPadZ],
            [L.strapX, L.strapBotY, L.mountPadZ],
            { mode: 'cross_chest', strapWidth: 0.052 * S, strapThick: 0.011 * S, inBackMountSpace: true, zeroOrigin: false }
        );
        const crossStrap = markNamedPart(makeMesh('bandolier_cross_strap', crossStrapGeo, matLeather));
        animGroup.add(crossStrap);

        const shoulderStrapGeo = makeTorsoConformedStrap(
            clr,
            [L.strapX, L.strapTopY, L.mountPadZ],
            [L.strapX, L.strapBotY, L.mountPadZ],
            { mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: true, zeroOrigin: false }
        );
        const shoulderStrap = markNamedPart(makeMesh('shoulder_support_strap', shoulderStrapGeo, matDarkLeather));
        animGroup.add(shoulderStrap);
    } else {
        for (const [idx, sx] of [-L.strapX * 0.72, L.strapX * 0.72].entries()) {
            const tuckedLoop = makeMesh(`tucked_strap_fold_${idx + 1}`, makeRoundedBox(0.038 * S, 0.085 * S, 0.016 * S, 0.006 * S, 2, 2.4), matLeather);
            tuckedLoop.position.set(sx, L.strapTopY - 0.04 * S, L.mountPadZ + 0.012 * S);
            animGroup.add(tuckedLoop);
        }
    }

    // 2. Articulated Satchel Body (pack_sway_pivot with strict -4 deg negative X cap)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const hangerL = makeMesh('pack_hanger_l', makeRoundedBox(0.032 * S, 0.048 * S, 0.042 * S, 0.006 * S, 2, 2.4), matBrass);
    hangerL.position.set(-L.packW * 0.30, 0.012 * S, 0.010 * S);
    const hangerR = makeMesh('pack_hanger_r', makeRoundedBox(0.032 * S, 0.048 * S, 0.042 * S, 0.006 * S, 2, 2.4), matBrass);
    hangerR.position.set(L.packW * 0.30, 0.012 * S, 0.010 * S);
    packSwayPivot.add(hangerL, hangerR);

    const satchelBody = markNamedPart(makeMesh(
        'satchel_body',
        makeRecessedPanel(L.packW, L.packH, L.packD, 0.022 * S, 0.078 * S, 0.014 * S, { upAxis: '+y' }),
        matLeather
    ));
    satchelBody.position.set(0, L.packCenterY, L.packCenterZ);
    packSwayPivot.add(satchelBody);

    // Interior alchemy contents visible when flap opens
    const innerParchment = makeMesh('interior_notes_bundle', makeRoundedBox(L.packW * 0.42, 0.065 * S, L.packD * 0.56, 0.008 * S, 2, 2.4), matParchment);
    innerParchment.position.set(-L.packW * 0.16, L.packCenterY + L.packH * 0.32, L.packCenterZ);
    innerParchment.rotation.z = 0.08;
    const innerReserveCork = makeMesh('interior_reserve_stoppers', makeRoundedBox(L.packW * 0.34, 0.055 * S, L.packD * 0.50, 0.008 * S, 2, 2.4), matCork);
    innerReserveCork.position.set(L.packW * 0.17, L.packCenterY + L.packH * 0.30, L.packCenterZ);
    packSwayPivot.add(innerParchment, innerReserveCork);

    // Reinforced stepped leather base cradle + brass corner guards
    const baseCradle = markNamedPart(makeMesh('satchel_base_cradle', makeRoundedBox(L.packW + 0.018 * S, 0.056 * S, L.packD + 0.018 * S, 0.014 * S, 2, 2.5), matDarkLeather));
    baseCradle.position.set(0, L.packCenterY - L.packH * 0.5 + 0.020 * S, L.packCenterZ);
    packSwayPivot.add(baseCradle);

    for (const sx of [-1, 1]) {
        const stud = makeMesh(`base_stud_${sx < 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.009 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 10), matBrass);
        stud.position.set(sx * (L.packW * 0.34), L.packCenterY - L.packH * 0.5 - 0.012 * S, L.packCenterZ);
        stud.rotation.x = Math.PI;
        packSwayPivot.add(stud);

        const cornerGuard = makeMesh(`satchel_corner_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.052 * S, 0.038 * S, 0.008 * S, 2, 2.4), matBrass);
        cornerGuard.position.set(sx * (L.packW * 0.5 + 0.002 * S), L.packCenterY - L.packH * 0.5 + 0.024 * S, L.packCenterZ + L.packD * 0.5 - 0.006 * S);
        packSwayPivot.add(cornerGuard);
    }

    // 3. Diagonal Potion Bandolier Rack & Sculpted Glass Vials across the +Z Face
    const vialRackGroup = markNamedPart(makeGroup('potion_bandolier_rack'));
    vialRackGroup.position.set(0, L.packCenterY - 0.018 * S, L.packCenterZ + L.packD * 0.5 + 0.006 * S);
    vialRackGroup.rotation.z = L.beltTiltRad;
    packSwayPivot.add(vialRackGroup);

    const bandolierBelt = markNamedPart(makeMesh('front_bandolier_belt', makeRoundedBox(L.packW + 0.028 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.4), matDarkLeather));
    bandolierBelt.position.set(0, 0, 0);
    vialRackGroup.add(bandolierBelt);

    for (const sx of [-1, 1]) {
        const beltBuckle = makeMesh(`belt_cinch_buckle_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.064 * S, 0.032 * S, 0.006 * S, 2, 2.4), matBrass);
        beltBuckle.position.set(sx * (L.packW * 0.5 + 0.008 * S), 0, -0.004 * S);
        vialRackGroup.add(beltBuckle);
    }

    const vialSpan = (L.packW - 0.065 * S);
    const vialStep = vialCount > 1 ? vialSpan / (vialCount - 1) : 0;

    for (let i = 0; i < vialCount; i++) {
        const vx = vialCount > 1 ? -vialSpan * 0.5 + i * vialStep : 0;
        const vialGroup = makeGroup(`potion_vial_${i + 1}`);
        vialGroup.position.set(vx, 0.004 * S, 0.024 * S);
        vialGroup.rotation.z = (rand() - 0.5) * 0.07;
        vialGroup.rotation.x = 0.04;
        vialRackGroup.add(vialGroup);

        const isBulbous = i % 3 === 0;
        const isConical = i % 3 === 1;
        const useHeroGlow = i === Math.floor(vialCount * 0.5) || i === 0;
        const liqMat = useHeroGlow ? matPotionHero : matPotionAlt;

        // Leather holster strap + brass rivet securing vial to diagonal belt
        const holsterRing = makeMesh(`vial_holster_${i + 1}`, makeRoundedBox(L.rVial * 2.25, 0.030 * S, L.rVial * 2.15, 0.007 * S, 2, 2.4), matLeather);
        holsterRing.position.set(0, -0.006 * S, -0.008 * S);
        const holsterRivet = makeMesh(`vial_rivet_${i + 1}`, new THREE.SphereGeometry(L.rRivet * 0.9, 8, 6), matBrass);
        holsterRivet.position.set(0, -0.006 * S, L.rVial * 1.02);
        vialGroup.add(holsterRing, holsterRivet);

        // Glass flask silhouette (watertight lathe)
        const glassPts = isBulbous
            ? [[0, -0.048 * S], [0.016 * S, -0.046 * S], [L.rFlask, -0.028 * S], [L.rFlask * 0.96, -0.004 * S], [0.011 * S, 0.018 * S], [0.011 * S, 0.042 * S], [0.015 * S, 0.047 * S], [0.010 * S, 0.050 * S], [0, 0.050 * S]]
            : isConical
                ? [[0, -0.048 * S], [L.rFlask * 0.96, -0.046 * S], [L.rFlask * 0.88, -0.030 * S], [0.013 * S, 0.014 * S], [0.011 * S, 0.042 * S], [0.015 * S, 0.047 * S], [0.010 * S, 0.050 * S], [0, 0.050 * S]]
                : [[0, -0.048 * S], [L.rVial * 0.85, -0.046 * S], [L.rVial, -0.036 * S], [L.rVial, 0.014 * S], [0.011 * S, 0.024 * S], [0.011 * S, 0.044 * S], [0.015 * S, 0.048 * S], [0.010 * S, 0.051 * S], [0, 0.051 * S]];
        const glassMesh = makeMesh(`vial_glass_${i + 1}`, makeLatheProfile(glassPts, 14), matGlass, false);
        vialGroup.add(glassMesh);

        // Inner elixir liquid (watertight, inset cleanly inside glass)
        const liqPts = isBulbous
            ? [[0, -0.042 * S], [0.013 * S, -0.040 * S], [L.rFlask * 0.80, -0.025 * S], [L.rFlask * 0.76, -0.006 * S], [0.014 * S, 0.004 * S], [0, 0.004 * S]]
            : isConical
                ? [[0, -0.042 * S], [L.rFlask * 0.78, -0.040 * S], [L.rFlask * 0.68, -0.024 * S], [0.012 * S, 0.002 * S], [0, 0.002 * S]]
                : [[0, -0.042 * S], [L.rVial * 0.72, -0.040 * S], [L.rVial * 0.78, -0.032 * S], [L.rVial * 0.78, 0.004 * S], [0, 0.004 * S]];
        const liqMesh = makeMesh(`vial_liquid_${i + 1}`, makeLatheProfile(liqPts, 12), liqMat, false);
        vialGroup.add(liqMesh);

        // Cork stopper + brass neck collar
        const corkMesh = makeMesh(`vial_cork_${i + 1}`, makeLatheProfile([
            [0, 0.042 * S], [L.rCork * 0.85, 0.042 * S], [L.rCork * 1.15, 0.066 * S], [L.rCork * 0.95, 0.070 * S], [0, 0.070 * S]
        ], 10), matCork);
        const neckRing = makeMesh(`vial_neck_ring_${i + 1}`, new THREE.TorusGeometry(0.0125 * S, 0.0028 * S, 6, 12), matBrass);
        neckRing.position.set(0, 0.034 * S, 0);
        neckRing.rotation.x = Math.PI * 0.5;
        vialGroup.add(corkMesh, neckRing);
    }

    // 4. Hinged Leather Flap Lid (flap_lid_pivot at upper-rear rim, openAmount sunk in flapOffset)
    const flapHingeY = L.packCenterY + L.packH * 0.5 - 0.004 * S;
    const flapHingeZ = L.packCenterZ - L.packD * 0.46;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const flapTop = markNamedPart(makeMesh('flap_lid_top', makeRoundedBox(L.packW + 0.022 * S, L.flapThick, L.packD + 0.024 * S, 0.009 * S, 2, 2.5), matLeather));
    flapTop.position.set(0, L.flapThick * 0.5, L.packD * 0.48);
    flapOffset.add(flapTop);

    const flapFrontTongue = markNamedPart(makeMesh('flap_front_tongue', makeRoundedBox(L.packW * 0.72, 0.085 * S, 0.022 * S, 0.009 * S, 2, 2.5, 0.86), matDarkLeather));
    flapFrontTongue.position.set(0, -0.034 * S, L.packD * 0.96);
    flapOffset.add(flapFrontTongue);

    const flapClasp = markNamedPart(makeMesh('flap_brass_clasp', makeRoundedBox(0.056 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4), matBrass));
    flapClasp.position.set(0, -0.052 * S, L.packD * 0.98 + 0.006 * S);
    flapOffset.add(flapClasp);

    // Circular Alchemical Crest Decal on flap top face
    mountSurfaceDecal('flap_crest_decal', flapTop, matCrestDecal, [0.105 * S, 0.105 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapOffset
    });

    // Arched leather carrying handle mounted cleanly on top of flap (zero hinge-sweep collision)
    const handleArch = makeMesh('flap_carry_handle', makeTaperedTube([
        [-0.068 * S, L.flapThick * 0.8, L.packD * 0.24],
        [-0.048 * S, L.flapThick + 0.044 * S, L.packD * 0.24],
        [0, L.flapThick + 0.052 * S, L.packD * 0.24],
        [0.048 * S, L.flapThick + 0.044 * S, L.packD * 0.24],
        [0.068 * S, L.flapThick * 0.8, L.packD * 0.24]
    ], 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] }), matDarkLeather);
    flapOffset.add(handleArch);

    for (const sx of [-1, 1]) {
        const hingeStrap = makeMesh(`flap_hinge_strap_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.028 * S, 0.040 * S, 0.005 * S, 2, 2.4), matBrass);
        hingeStrap.position.set(sx * (L.packW * 0.30), L.flapThick * 0.4, 0.012 * S);
        flapOffset.add(hingeStrap);
    }

    // 5. Asymmetric Hero Side Kit (Left: Rolled Formula Scroll | Right: Brass Reagent Lantern)
    if (hasSideKit) {
        // Left side (-X): Rolled parchment scroll with brass endcaps + leather cinch loops
        const scrollGroup = markNamedPart(makeGroup('side_scroll_kit'));
        scrollGroup.position.set(-L.packW * 0.5 - L.rScroll * 0.85, L.packCenterY + 0.020 * S, L.packCenterZ + 0.008 * S);
        scrollGroup.rotation.z = 0.06;
        packSwayPivot.add(scrollGroup);

        const scrollBody = makeMesh('formula_scroll_roll', makeLatheProfile([
            [0, -L.scrollLen * 0.5], [L.rScroll * 0.88, -L.scrollLen * 0.5], [L.rScroll, -L.scrollLen * 0.45],
            [L.rScroll, L.scrollLen * 0.45], [L.rScroll * 0.88, L.scrollLen * 0.5], [0, L.scrollLen * 0.5]
        ], 12), matParchment);
        scrollGroup.add(scrollBody);

        for (const sy of [-1, 1]) {
            const cap = makeMesh(`scroll_cap_${sy < 0 ? 'bot' : 'top'}`, makeLatheProfile([
                [0, -0.016 * S], [L.rScroll * 1.12, -0.016 * S], [L.rScroll * 1.12, 0.014 * S], [L.rScroll * 0.72, 0.020 * S], [0, 0.020 * S]
            ], 12), matBrass);
            cap.position.set(0, sy * (L.scrollLen * 0.48), 0);
            if (sy < 0) cap.rotation.x = Math.PI;
            scrollGroup.add(cap);

            const cinch = makeMesh(`scroll_cinch_${sy < 0 ? 'bot' : 'top'}`, makeRoundedBox(L.rScroll * 2.5, 0.022 * S, L.rScroll * 2.3, 0.006 * S, 2, 2.4), matDarkLeather);
            cinch.position.set(L.rScroll * 0.25, sy * (L.scrollLen * 0.24), 0);
            scrollGroup.add(cinch);
        }

        const scrollWaxSeal = makeMesh('scroll_wax_seal', makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.015 * S, 0.006 * S], [0.011 * S, 0.009 * S], [0, 0.009 * S]
        ], 10), matWax);
        scrollWaxSeal.position.set(-L.rScroll * 0.96, 0, 0.006 * S);
        scrollWaxSeal.rotation.z = Math.PI * 0.5;
        scrollGroup.add(scrollWaxSeal);

        // Right side (+X): Brass reagent lantern suspended from solid brass bracket
        const lanternGroup = markNamedPart(makeGroup('side_reagent_lantern'));
        lanternGroup.position.set(L.packW * 0.5 + L.rLantern * 1.15, L.packCenterY - 0.010 * S, L.packCenterZ + 0.010 * S);
        packSwayPivot.add(lanternGroup);

        const lanternBracket = makeMesh('lantern_mount_bracket', makeRoundedBox(L.rLantern * 1.5, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4), matBrass);
        lanternBracket.position.set(-L.rLantern * 0.65, L.lanternH * 0.56, 0);
        const lanternCap = makeMesh('lantern_brass_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.85, 0.024 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
        ], 12), matBrass);
        lanternCap.position.set(0, L.lanternH * 0.34, 0);
        const lanternBase = makeMesh('lantern_brass_base', makeLatheProfile([
            [0, -0.022 * S], [L.rLantern * 0.96, -0.022 * S], [L.rLantern * 1.16, 0], [0, 0]
        ], 12), matBrass);
        lanternBase.position.set(0, -L.lanternH * 0.36, 0);
        const lanternGlass = makeMesh('lantern_glass_globe', makeLatheProfile([
            [0, -L.lanternH * 0.36], [L.rLantern * 0.88, -L.lanternH * 0.34], [L.rLantern, 0], [L.rLantern * 0.88, L.lanternH * 0.34], [0, L.lanternH * 0.36]
        ], 12), matGlass, false);
        const lanternCore = makeMesh('lantern_glow_core', makeLatheProfile([
            [0, -L.lanternH * 0.22], [L.rLantern * 0.55, -L.lanternH * 0.14], [L.rLantern * 0.62, 0.01 * S], [L.rLantern * 0.36, L.lanternH * 0.18], [0, L.lanternH * 0.22]
        ], 10), matLanternGlow, false);
        lanternGroup.add(lanternBracket, lanternCap, lanternBase, lanternGlass, lanternCore);

        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3 + 0.35;
            const bar = makeMesh(`lantern_cage_bar_${b + 1}`, new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, L.lanternH * 0.76, 6), matIron);
            bar.position.set(Math.cos(ang) * L.rLantern * 1.04, 0, Math.sin(ang) * L.rLantern * 1.04);
            lanternGroup.add(bar);
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.packCenterY + L.packH * 0.15, L.packCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', flapOffset, [0, L.flapThick + 0.01 * S, L.packD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('potion_draw_slot', packSwayPivot, [0, L.packCenterY + 0.04 * S, L.packCenterZ + L.packD * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['pickup'] });

    addCollider({
        name: 'col_back_plate', type: 'box', parentNode: animGroup,
        center: [0, 0, L.mountPadZ], halfExtents: [L.backPadW * 0.5, L.backPadH * 0.5, L.backPadD * 0.5], layer: 'equipment'
    });
    addCollider({
        name: 'col_satchel_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.packCenterY, L.packCenterZ + 0.015 * S],
        halfExtents: [L.packW * 0.52 + (hasSideKit ? 0.07 * S : 0), L.packH * 0.52, L.packD * 0.62], layer: 'equipment'
    });
    addCollider({
        name: 'col_flap_lid', type: 'box', parentNode: flapLidPivot,
        center: [0, L.flapThick * 0.5, L.packD * 0.48],
        halfExtents: [L.packW * 0.52, L.flapThick * 0.75, L.packD * 0.52], layer: 'equipment'
    });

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