// Asset: wooden_boomerang | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_boomerang',
    name: 'Wooden Boomerang',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'thrown_projectile', 'wooden_carving'],
    sceneTags: ['weapon', 'boomerang', 'wooden', 'aboriginal', 'tribal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomerangCurve: { type: 'number', group: 'proportion', default: 0.52, min: 0.40, max: 0.65, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.55, min: 0.45, max: 0.65, step: 0.05 },
        hasLeatherWrap: { type: 'boolean', group: 'structure', default: true },
        hasFeatherCharms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Outback Carver', values: { rarity: 'rare', accentColor: '', boomerangCurve: 0.52, wingSpan: 0.55, hasLeatherWrap: true, hasFeatherCharms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quick Wing', values: { rarity: 'rare', accentColor: '', boomerangCurve: 0.40, wingSpan: 0.45, hasLeatherWrap: false, hasFeatherCharms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Greatwing', values: { rarity: 'legendary', accentColor: '', boomerangCurve: 0.62, wingSpan: 0.65, hasLeatherWrap: true, hasFeatherCharms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Windrunner', values: { rarity: 'epic', accentColor: '#00E5FF', boomerangCurve: 0.55, wingSpan: 0.58, hasLeatherWrap: true, hasFeatherCharms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Crescent', values: { rarity: 'epic', accentColor: '#FF9E2C', boomerangCurve: 0.65, wingSpan: 0.50, hasLeatherWrap: true, hasFeatherCharms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_spear', 'tribal_shield', 'stone_hatchet', 'stylized_campfire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomerangCurve = clamp(options.boomerangCurve, 0.40, 0.65, 0.52);
    const wingSpan = clamp(options.wingSpan, 0.45, 0.65, 0.55);
    const hasLeatherWrap = options.hasLeatherWrap !== undefined ? Boolean(options.hasLeatherWrap) : true;
    const hasFeatherCharms = options.hasFeatherCharms !== undefined ? Boolean(options.hasFeatherCharms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, boomerangCurve, wingSpan, hasLeatherWrap, hasFeatherCharms, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#9C6B3F', woodDark: '#6E4726', paint: '#C93B4B', leather: '#5A3A22', gem: '#EEF5FB', glow: '#FF9E2C' },
        epic: { wood: '#7A5A3A', woodDark: '#4A3222', paint: '#D4A24C', leather: '#3E2A1E', gem: '#00E5FF', glow: '#00E5FF' },
        legendary: { wood: '#5A3C24', woodDark: '#332012', paint: '#C93B4B', leather: '#2A1A0F', gem: '#FF3B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingL: (wingSpan * 0.5) * S,
        thicknessX: 0.038 * S,
        widthY: 0.065 * S,
        curveZ: boomerangCurve * S,
        gripSize: 0.08 * S
    });

    const matWood = makeMat('mat_boom_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.04, microKind: 'bark' });
    const matWoodDark = makeMat('mat_boom_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'bark' });
    const matPaint = makeMat('mat_boom_paint', 'primary_surface', { color: pal.paint, roughness: 0.65, metalness: 0.04 });
    const matLeather = makeMat('mat_boom_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matGem = makeMat('mat_boom_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matFeather = makeMat('mat_boom_feather', 'cloth_accent', { color: '#EEF5FB', roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boom_wood) matByName.mat_boom_wood.color.set(p.wood);
        if (matByName.mat_boom_wood_dark) matByName.mat_boom_wood_dark.color.set(p.woodDark);
        if (matByName.mat_boom_paint) matByName.mat_boom_paint.color.set(p.paint);
        if (matByName.mat_boom_leather) matByName.mat_boom_leather.color.set(p.leather);
        if (matByName.mat_boom_gem) {
            matByName.mat_boom_gem.color.set(g);
            setDayEmissive(matByName.mat_boom_gem, g, 0.25);
            setNightEmissive(matByName.mat_boom_gem, g, 1.5);
        }
    });

    const bumerangPivot = markNamedPart(makeBonePivot('boomerang_main_pivot', animGroup, [0, 0, 0], {
        role: 'prop_root', order: 'XYZ', axes: ['x', 'y', 'z']
    }));

    // Bentukkan satah 2D (Z, Y) bumerang melengkung yang asimetri (gaya chibi vinyl bersudut tegap)
    // Grip diletakkan tegak pada origin [0,0,0]
    const w = L.widthY;
    const h = L.wingL;
    const cz = L.curveZ;

    const wingShapePoints = [
        // Sisi Sayap A (Kiri / Bawah - menghala ke -Z dan +Y sedikit)
        [-cz * 0.9, -h * 0.8],
        [-cz, -h * 0.9],
        [-cz * 0.95, -h * 0.95], // Hujung tumpul bersudut chibi
        [-cz * 0.75, -h * 0.8],
        
        // Grip Tengah (Origin berdekatan [0,0,0])
        [-w * 0.4, -w * 0.5],
        [0, -w * 0.2],
        [w * 0.4, w * 0.1],

        // Sisi Sayap B (Kanan / Atas - melengkung ke +Z dan +Y tinggi)
        [cz * 0.7, h * 0.8],
        [cz * 0.95, h * 0.95], // Hujung sayap bertindak aero
        [cz, h * 0.9],
        [cz * 0.85, h * 0.75],
        
        // Bahagian Tulang Belakang Dalaman (Spine)
        [w * 0.2, w * 0.4],
        [-w * 0.1, 0],
        [-w * 0.5, -w * 0.4]
    ];

    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        wingShapePoints,
        L.thicknessX,
        0.012 * S,
        { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ), 0.12);

    const bumerangMesh = markNamedPart(makeMesh('wooden_boomerang_body', bodyGeo, matWood));
    bumerangPivot.add(bumerangMesh);
    bodyGeo.dispose();

    // Tambah corak ukiran kayu berjalur tebal gaya puak (Tribal Carver Style)
    const paintStripes = [
        { name: 'stripe_top_1', pos: [0, h * 0.4, cz * 0.4], size: [L.thicknessX * 1.05, 0.025 * S, w * 1.1] },
        { name: 'stripe_top_2', pos: [0, h * 0.6, cz * 0.6], size: [L.thicknessX * 1.05, 0.02 * S, w * 0.95] },
        { name: 'stripe_bot_1', pos: [0, -h * 0.4, -cz * 0.4], size: [L.thicknessX * 1.05, 0.025 * S, w * 1.1] },
        { name: 'stripe_bot_2', pos: [0, -h * 0.6, -cz * 0.6], size: [L.thicknessX * 1.05, 0.02 * S, w * 0.95] }
    ];

    paintStripes.forEach(st => {
        const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(st.size[0], st.size[1], st.size[2], 0.004 * S, 2, 2.5));
        const stripeMesh = makeMesh(st.name, stripeGeo, matPaint);
        stripeMesh.position.set(st.pos[0], st.pos[1], st.pos[2]);
        bumerangPivot.add(stripeMesh);
        stripeGeo.dispose();
    });

    // Jaluran kulit pemegang ergonomic grip di tengah bumerang
    if (hasLeatherWrap) {
        const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thicknessX * 1.12, L.gripSize, w * 1.25, 0.006 * S, 2, 2.5));
        const leatherWrap = markNamedPart(makeMesh('boomerang_grip_wrap', wrapGeo, matLeather));
        leatherWrap.position.set(0, -0.05 * S, -0.05 * S);
        bumerangPivot.add(leatherWrap);
        wrapGeo.dispose();
    }

    // Soket Permata Arcane terbenam di tengah-tengah siku bumerang
    const gemHolderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thicknessX * 1.08, 0.046 * S, 0.046 * S, 0.006 * S, 2, 2.5));
    const gemHolder = makeMesh('boomerang_gem_holder', gemHolderGeo, matWoodDark);
    gemHolder.position.set(0, 0.04 * S, -0.02 * S);
    bumerangPivot.add(gemHolder);
    gemHolderGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bumerangPivot, [0, 0.04 * S, -0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.016 * S, 0)));
    const gemMesh = makeMesh('boomerang_core_gem', gemGeo, matGem, false);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Pelekat Decal Khas - Simbol helang/angin di bahagian flat sayap
    const eagleMat = makeCanvasDecal('mat_boom_decal', (ctx, width, height) => {
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = pal.paint;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, width * 0.4, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(width * 0.25, height * 0.5);
        ctx.lineTo(width * 0.5, height * 0.25);
        ctx.lineTo(width * 0.75, height * 0.5);
        ctx.lineTo(width * 0.5, height * 0.75);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.60, metalness: 0.1 });

    mountSurfaceDecal('boomerang_tribal_crest', bumerangMesh, eagleMat, [0.05 * S, 0.05 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        parent: bumerangPivot
    });

    // Loket Bulu Hiasan di bawah pemegang bumerang
    if (hasFeatherCharms) {
        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
        const charmRing = makeMesh('charm_ring', ringGeo, matWoodDark);
        charmRing.position.set(0, -h * 0.35, -cz * 0.35);
        bumerangPivot.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('feather_tassel_pivot', bumerangPivot, [0, -h * 0.38, -cz * 0.38], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const tassel = makeSkinnedTube('feather_strand', [
            [0, 0, 0], [0, -0.05 * S, -0.01 * S], [0.005 * S, -0.11 * S, -0.02 * S]
        ], [0.012 * S, 0.016 * S, 0.006 * S], matFeather, {
            boneCount: 3, bonePrefix: 'feather_bone', parent: tasselPivot, profile: 'ribbon', aspect: 0.35
        });

        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Soket & Perlanggaran
    addSocket('grip', bumerangPivot, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bumerangPivot, [cz * 0.95, h * 0.95, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_muzzle'] });
    addAutoCollider(bumerangPivot, { name: 'col_boomerang_body', type: 'capsule', axis: 'y', parentNode: bumerangPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}