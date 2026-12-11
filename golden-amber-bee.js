// Asset: golden_amber_bee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | rigClass: aquatic_flyer | vinyl_chibi Pop Mart Toy
export const meta = {
    id: 'golden_amber_bee',
    name: 'Golden Amber Bee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'honey_collector', 'poison_stinger'],
    sceneTags: ['insect', 'bee', 'chibi', 'cute', 'micro_beast', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_gold', options: ['amber_gold', 'bumble_yellow', 'honey_sweet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        abdomenSize: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.10 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.85, min: 0.70, max: 1.10, step: 0.10 },
        stingerStyle: { type: 'select', group: 'structure', default: 'classic_spike', options: ['classic_spike', 'harpoon_barbed', 'blunt_plug'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Buzzy Worker', values: { colorway: 'amber_gold', accentColor: '', abdomenSize: 1.15, wingSpan: 0.85, stingerStyle: 'classic_spike', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Sweetbee', values: { colorway: 'honey_sweet', accentColor: '', abdomenSize: 0.90, wingSpan: 0.70, stingerStyle: 'blunt_plug', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Queen', values: { colorway: 'bumble_yellow', accentColor: '', abdomenSize: 1.45, wingSpan: 1.10, stingerStyle: 'harpoon_barbed', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Honeyhunter', values: { colorway: 'amber_gold', accentColor: '#FF9E2C', abdomenSize: 1.15, wingSpan: 0.95, stingerStyle: 'classic_spike', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hornet Defender', values: { colorway: 'bumble_yellow', accentColor: '#C93B4B', abdomenSize: 1.25, wingSpan: 1.00, stingerStyle: 'harpoon_barbed', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_honey_hive', 'golden_pollen_crystal_shard', 'golden_hornet_scout', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeRoundedBox,
        makeFaceted, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_gold', 'bumble_yellow', 'honey_sweet'], 'amber_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const abdomenSize = clamp(options.abdomenSize, 0.90, 1.45, 1.15);
    const wingSpan = clamp(options.wingSpan, 0.70, 1.10, 0.85);
    const stingerStyle = pick(options.stingerStyle, ['classic_spike', 'harpoon_barbed', 'blunt_plug'], 'classic_spike');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, abdomenSize, wingSpan, stingerStyle, nightMode, scale: S });

    const PALETTES = {
        amber_gold: { head: '#2D1F10', body: '#FFA000', stripe: '#1C120C', wing: '#E5A93C', glow: '#FFB300' },
        bumble_yellow: { head: '#1F1E1A', body: '#FFEB3B', stripe: '#121212', wing: '#FFF59D', glow: '#FFEE58' },
        honey_sweet: { head: '#3E2723', body: '#FFB74D', stripe: '#2E1C0C', wing: '#FFE0B2', glow: '#FFB74D' }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoL: 0.36 * S,
        torsoRx: 0.18 * S,
        torsoRy: 0.18 * S,
        headLen: 0.22 * S,
        abdomenL: 0.48 * abdomenSize * S,
        abdomenRx: 0.22 * abdomenSize * S,
        abdomenRy: 0.22 * abdomenSize * S,
        wingW: wingSpan * 0.48 * S,
        wingH: wingSpan * 0.20 * S
    });

    // Materials
    const matHead = makeMat('mat_bee_head', 'organic_skin', { color: pal.head, roughness: 0.45, metalness: 0.05 });
    const matBody = makeMat('mat_bee_body', 'organic_skin', { color: pal.body, roughness: 0.55, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matStripe = makeMat('mat_bee_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.60, metalness: 0.01 });
    const matWing = makeMat('mat_bee_wing', 'glass_clear', { color: pal.wing, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.68 });
    const matGlow = makeMat('mat_bee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_head) matByName.mat_bee_head.color.set(p.head);
        if (matByName.mat_bee_body) matByName.mat_bee_body.color.set(p.body);
        if (matByName.mat_bee_stripe) matByName.mat_bee_stripe.color.set(p.stripe);
        if (matByName.mat_bee_wing) matByName.mat_bee_wing.color.set(p.wing);
        if (matByName.mat_bee_glow) {
            matByName.mat_bee_glow.color.set(g);
            setDayEmissive(matByName.mat_bee_glow, g, 0.4);
            setNightEmissive(matByName.mat_bee_glow, g, 2.0);
        }
    });

    // Root Body (Thorax)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-15, 15] }
    }));

    // Thorax Geometry (Chunky round G2 segment)
    const thoraxSpec = createCreatureTorsoSpec(L.torsoL, L.torsoRx, L.torsoRy, 1.0, 1.0, 0, { dorsalRidge: 0.0, sternalKeel: 0.0 });
    const thoraxMesh = makeMesh('bee_thorax', thoraxSpec.makeTorsoGeo(), matBody);
    bodyPivot.add(thoraxMesh);

    // Head Group
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0, L.torsoL * 0.5 + 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-30, 30], z: [-15, 15] }
    }));

    // Insects head setup
    const headSpec = { headProfile: 'arthropod_insect', headLen: L.headLen, craniumW: 0.20 * S, craniumH: 0.20 * S, snoutW: 0.12 * S, snoutH: 0.12 * S, snoutDrop: 0 };
    const headMesh = makeMesh('bee_head', makeCreatureHeadLoft(headSpec), matHead);
    headPivot.add(headMesh);

    // Eyes and Antennae
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matHead, trim: matStripe }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    // Cute fluffy neck collar trim
    const neckCollarGeo = makeTaperedTube([[0, 0, -0.01 * S], [0, 0, 0.02 * S]], [L.torsoRx * 1.15, L.torsoRx * 0.85], 12, 4);
    const neckCollar = makeMesh('bee_neck_fluff', neckCollarGeo, matStripe);
    neckCollar.position.set(0, 0, L.torsoL * 0.5 - 0.01 * S);
    bodyPivot.add(neckCollar);
    neckCollarGeo.dispose();

    // Abdomen Segment (Rear body - Honey Sack & Stripes)
    const abdomenPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, -0.02 * S, -L.torsoL * 0.5], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 10], y: [-20, 20] }
    }));

    // Abdomen body
    const abdomenSpec = createCreatureTorsoSpec(L.abdomenL, L.abdomenRx, L.abdomenRy, 0.7, 0.4, 0, { dorsalRidge: 0, sternalKeel: 0 });
    const abdomenMesh = makeMesh('bee_abdomen', abdomenSpec.makeTorsoGeo(), matBody);
    abdomenMesh.rotation.y = Math.PI; // Point tapered side backward
    abdomenMesh.position.set(0, 0, -L.abdomenL * 0.5);
    abdomenPivot.add(abdomenMesh);

    // Alternating Cute Rounded Vinyl Stripes (3 Bands)
    for (let i = 0; i < 3; i++) {
        const stripeZ = -L.abdomenL * 0.25 - (i * L.abdomenL * 0.25);
        const bandW = L.abdomenRx * (1.12 - (i * 0.15));
        const bandH = L.abdomenRy * (1.12 - (i * 0.15));
        const stripeGeo = makeRoundedBox(bandW * 2.0, bandH * 2.0, 0.04 * S, 0.01 * S, 4);
        const stripeMesh = makeMesh(`bee_stripe_${i}`, stripeGeo, matStripe);
        stripeMesh.position.set(0, 0, stripeZ);
        abdomenPivot.add(stripeMesh);
    }

    // Stinger Structure
    let stingerLen = 0.12 * S;
    let stingerR = 0.025 * S;
    let stingerPoints = [];
    if (stingerStyle === 'classic_spike') {
        stingerPoints = [[0, 0, 0], [0, 0, -stingerLen]];
    } else if (stingerStyle === 'harpoon_barbed') {
        stingerLen = 0.15 * S;
        stingerPoints = [[0, 0, 0], [0, 0.01 * S, -stingerLen * 0.4], [0, 0, -stingerLen]];
    } else {
        stingerLen = 0.06 * S;
        stingerR = 0.035 * S;
        stingerPoints = [[0, 0, 0], [0, 0, -stingerLen]];
    }
    const stingerGeo = makeTaperedTube(stingerPoints, [stingerR, 0.002 * S], 8, 4);
    const stingerMesh = makeMesh('bee_stinger', stingerGeo, matStripe);
    stingerMesh.position.set(0, 0, -L.abdomenL);
    abdomenPivot.add(stingerMesh);
    stingerGeo.dispose();

    // Wings Wings (Dual Action Pair - Upper/Lower)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingAttachPt = [sgn * L.torsoRx * 0.8, L.torsoRy * 0.8, 0.02 * S];

        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, wingAttachPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-10, 10], y: [-45, 45], z: [-30, 30] }
        }));

        // Forewing (Big Main Wing)
        const forewingGeo = makeRoundedBox(L.wingW, 0.008 * S, L.wingH, 0.006 * S, 4);
        const forewing = makeMesh(`bee_forewing_${side}`, forewingGeo, matWing);
        forewing.position.set(sgn * L.wingW * 0.48, 0.02 * S, L.wingH * 0.2);
        forewing.rotation.y = sgn * 0.12; // Sweep back
        wingPivot.add(forewing);

        // Hindwing (Small Cute Wing)
        const hindwingGeo = makeRoundedBox(L.wingW * 0.65, 0.006 * S, L.wingH * 0.65, 0.004 * S, 4);
        const hindwing = makeMesh(`bee_hindwing_${side}`, hindwingGeo, matWing);
        hindwing.position.set(sgn * L.wingW * 0.32, 0.01 * S, -L.wingH * 0.3);
        hindwing.rotation.y = -sgn * 0.08;
        wingPivot.add(hindwing);
    }

    // Cute Tiny Legs (3 Pairs, Chibi style, short & stubby)
    for (const p of [1, 2, 3]) {
        const pz = L.torsoL * 0.3 - (p - 1) * L.torsoL * 0.3;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legAttachPt = [sgn * L.torsoRx * 0.9, -L.torsoRy * 0.8, pz];

            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_${p}_pivot`, bodyPivot, legAttachPt, {
                role: 'rotary_actuator', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-20, 20], z: [-15, 15] }
            }));

            // Stubby segment
            const legGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.04 * S, -0.06 * S, 0], [sgn * 0.06 * S, -0.12 * S, -0.01 * S]], [0.02 * S, 0.015 * S, 0.01 * S], 8, 4);
            const legMesh = makeMesh(`bee_leg_${side}_${p}`, legGeo, matStripe);
            legPivot.add(legMesh);
            legGeo.dispose();
        }
    }

    // Sockets & Colliders
    addSocket('head_top', headPivot, [0, 0.12 * S, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, [0, -0.06 * S, 0.10 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    
    addAutoCollider(animGroup, { name: 'col_bee_thorax', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { wingSpan: Number((wingSpan * S).toFixed(4)) }
    });
}