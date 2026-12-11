// Asset: tactical_combat_boot | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tactical_combat_boot',
    name: 'Tactical Combat Boot',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'tactical_footwear'],
    sceneTags: ['boot', 'combat_boot', 'tactical', 'footwear', 'ecommerce', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coyote_tan', options: ['coyote_tan', 'stealth_obsidian', 'ranger_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        hasAnkleArmor: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coyote Tactical Showcase', values: { colorway: 'coyote_tan', accentColor: '', shaftHeightRatio: 1.0, hasAnkleArmor: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Cut Recon Boot', values: { colorway: 'stealth_obsidian', accentColor: '', shaftHeightRatio: 0.75, hasAnkleArmor: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High-Top Heavy Assault', values: { colorway: 'ranger_olive', accentColor: '', shaftHeightRatio: 1.25, hasAnkleArmor: true, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Showcase', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', shaftHeightRatio: 1.05, hasAnkleArmor: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Display No-Plinth', values: { colorway: 'coyote_tan', accentColor: '#FF9E2C', shaftHeightRatio: 0.85, hasAnkleArmor: true, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_chest_rig', 'combat_field_backpack', 'ballistic_ops_helmet', 'tactical_utility_gloves'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coyote_tan', 'stealth_obsidian', 'ranger_olive'], 'coyote_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeightRatio = clamp(options.shaftHeightRatio, 0.75, 1.25, 1.0);
    const hasAnkleArmor = options.hasAnkleArmor !== undefined ? Boolean(options.hasAnkleArmor) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeightRatio, hasAnkleArmor, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        coyote_tan: { leather: '#9E7852', cordura: '#7D6044', rubber: '#2E2B28', trim: '#52453A', hardware: '#B89B5E', plinth: '#23272F', glow: '#FF9E2C', label: 'COYOTE MK-IV' },
        stealth_obsidian: { leather: '#323740', cordura: '#232730', rubber: '#181B20', trim: '#3E4552', hardware: '#8F9AA8', plinth: '#1E222A', glow: '#00E5FF', label: 'STEALTH OPS-9' },
        ranger_olive: { leather: '#526148', cordura: '#3D4B36', rubber: '#242923', trim: '#475240', hardware: '#B8A068', plinth: '#222826', glow: '#3FB950', label: 'RANGER GR-7' }
    };
    const pal = PALETTES[colorway] || PALETTES.coyote_tan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: hasPedestal ? 0.14 * S : 0,
        plinthD: 1.04 * S,
        bootBaseY: hasPedestal ? 0.148 * S : 0,
        lugH: 0.044 * S,
        outsoleH: 0.048 * S,
        midsoleH: 0.072 * S,
        bootHalfW: 0.165 * S,
        heelZ: -0.37 * S,
        toeZ: 0.43 * S,
        shaftZ: -0.17 * S,
        shaftH: 0.50 * S * shaftHeightRatio,
        shaftRx: 0.132 * S,
        shaftRz: 0.158 * S,
        smoothness: roleProfile.smoothness
    });

    const soleBaseY = L.bootBaseY + L.lugH;
    const midsoleY = soleBaseY + L.outsoleH;
    const vampBaseY = midsoleY + L.midsoleH;
    const shaftTopY = vampBaseY + L.shaftH;

    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matCordura = makeMat('mat_boot_cordura', 'cloth_accent', {
        color: pal.cordura, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_boot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_boot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_boot_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLining = makeMat('mat_boot_lining', 'cloth_accent', {
        color: '#1E2026', roughness: 0.90, metalness: 0.0
    });
    const matPlinth = makeMat('mat_boot_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_boot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coyote_tan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_cordura) matByName.mat_boot_cordura.color.set(p.cordura);
        if (matByName.mat_boot_rubber) matByName.mat_boot_rubber.color.set(p.rubber);
        if (matByName.mat_boot_trim) matByName.mat_boot_trim.color.set(p.trim);
        if (matByName.mat_boot_hardware) matByName.mat_boot_hardware.color.set(p.hardware);
        if (matByName.mat_boot_plinth) matByName.mat_boot_plinth.color.set(p.plinth);
        if (matByName.mat_boot_glow) {
            matByName.mat_boot_glow.color.set(g);
            setDayEmissive(matByName.mat_boot_glow, g, 0.24);
            setNightEmissive(matByName.mat_boot_glow, g, 1.45);
        }
    });

    // Helper profile builders (local to buildAsset)
    const makeFootprintProfile = (scaleX = 1.0, scaleZ = 1.0) => {
        const pts = [];
        const segs = 24;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const sinA = Math.sin(a);
            const cosA = Math.cos(a);
            // cosA -> X width, sinA -> Z length (+1 toe, -1 heel)
            const zPos = sinA >= 0 ? sinA * L.toeZ : sinA * Math.abs(L.heelZ);
            const archPinch = 1.0 - 0.16 * Math.exp(-Math.pow((sinA + 0.18) / 0.34, 2));
            const heelTaper = sinA < -0.45 ? (1.0 - 0.14 * ((-sinA - 0.45) / 0.55)) : 1.0;
            const toeFullness = sinA > 0.25 ? (1.0 + 0.08 * Math.sin(((sinA - 0.25) / 0.75) * Math.PI)) : 1.0;
            const xPos = cosA * L.bootHalfW * archPinch * heelTaper * toeFullness;
            pts.push([xPos * scaleX, zPos * scaleZ]);
        }
        return pts;
    };

    const makeEllipticalRing = (rx, rz, segs = 20, pinchBack = 0.0) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const cx = Math.cos(a);
            const sz = Math.sin(a);
            const backPinch = sz < 0 ? (1.0 - pinchBack * (-sz)) : 1.0;
            pts.push([cx * rx * backPinch, sz * rz]);
        }
        return pts;
    };

    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, L.smoothness),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0.02 * S);
        animGroup.add(plinthMesh);

        const deckMesh = markNamedPart(makeMesh(
            'showcase_plinth_deck',
            makeRoundedBox(L.plinthW - 0.07 * S, 0.024 * S, L.plinthD - 0.07 * S, 0.012 * S, 2, L.smoothness),
            matHardware
        ));
        deckMesh.position.set(0, L.plinthH + 0.008 * S, 0.02 * S);
        animGroup.add(deckMesh);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, L.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, 0.02 * S + sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const accentBarL = makeMesh('showcase_plinth_glow_l', makeRoundedBox(0.016 * S, 0.018 * S, L.plinthD * 0.62, 0.005 * S, 2, 2.4), matGlow, false);
        accentBarL.position.set(L.plinthW * 0.5 + 0.002 * S, L.plinthH * 0.52, 0.02 * S);
        const accentBarR = makeMesh('showcase_plinth_glow_r', makeRoundedBox(0.016 * S, 0.018 * S, L.plinthD * 0.62, 0.005 * S, 2, 2.4), matGlow, false);
        accentBarR.position.set(-L.plinthW * 0.5 - 0.002 * S, L.plinthH * 0.52, 0.02 * S);
        animGroup.add(accentBarL, accentBarR);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, L.smoothness),
            matHardware
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_boot_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F5F8';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText(pal.label, 34, 72, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('ALL-TERRAIN LUG // CORDURA 1000D', 34, 122, w - 68);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, vampBaseY + L.shaftH * 0.42, 0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = 0.56 * S;
        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.011 * S, 8, 36);
        const orbitRing = makeMesh('showcase_orbit_ring', ringGeo, matHardware);
        orbitRing.rotation.set(Math.PI * 0.5 + 0.24, 0, 0.14);
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const orbNode = makeMesh(`showcase_orbit_node_${idx + 1}`, nodeGeo, matGlow, false);
            orbNode.position.set(sgn * rOrbit, sgn * 0.08 * S, 0);
            ringPivot.add(orbNode);
        }
        nodeGeo.dispose();
    }

    const bootGroup = makeGroup('boot_assembly');
    animGroup.add(bootGroup);

    // 1. Outsole Base Plate & Aggressive Tread Lugs
    const soleProf = makeFootprintProfile(1.0, 1.0);
    const outsoleGeo = makeLoftSurface(
        [[0, soleBaseY - 0.006 * S, 0], [0, soleBaseY + L.outsoleH * 0.35, 0], [0, soleBaseY + L.outsoleH * 0.85, 0], [0, soleBaseY + L.outsoleH + 0.008 * S, 0]],
        [
            { t: 0, profile: soleProf, scaleX: 0.96, scaleY: 0.96 },
            { t: 0.35, profile: soleProf, scaleX: 1.02, scaleY: 1.02 },
            { t: 0.85, profile: soleProf, scaleX: 1.00, scaleY: 1.00 },
            { t: 1.0, profile: soleProf, scaleX: 0.95, scaleY: 0.95 }
        ],
        { tubularSeg: 8, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const outsoleMesh = markNamedPart(makeMesh('boot_outsole_plate', outsoleGeo, matRubber));
    bootGroup.add(outsoleMesh);

    const lugGeoF = makeRoundedBox(0.092 * S, L.lugH + 0.016 * S, 0.068 * S, 0.010 * S, 2, 2.4);
    const foreLugZ = [0.06 * S, 0.18 * S, 0.30 * S];
    for (const [zi, zPos] of foreLugZ.entries()) {
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`boot_lug_f_${zi + 1}_${sx > 0 ? 'l' : 'r'}`, lugGeoF, matRubber);
            lug.position.set(sx * (zi === 2 ? 0.068 * S : 0.088 * S), L.bootBaseY + L.lugH * 0.5 + 0.006 * S, zPos);
            lug.rotation.y = sx * 0.22;
            bootGroup.add(lug);
        }
    }
    lugGeoF.dispose();

    const lugGeoR = makeRoundedBox(0.095 * S, L.lugH + 0.018 * S, 0.082 * S, 0.010 * S, 2, 2.4);
    const rearLugZ = [-0.18 * S, -0.30 * S];
    for (const [zi, zPos] of rearLugZ.entries()) {
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`boot_lug_r_${zi + 1}_${sx > 0 ? 'l' : 'r'}`, lugGeoR, matRubber);
            lug.position.set(sx * (zi === 1 ? 0.070 * S : 0.082 * S), L.bootBaseY + L.lugH * 0.5 + 0.007 * S, zPos);
            lug.rotation.y = -sx * 0.18;
            bootGroup.add(lug);
        }
    }
    lugGeoR.dispose();

    const toeBumper = markNamedPart(makeMesh(
        'boot_toe_bumper',
        makeRoundedBox(0.19 * S, 0.105 * S, 0.11 * S, 0.038 * S, 3, 2.4),
        matRubber
    ));
    toeBumper.position.set(0, midsoleY + 0.045 * S, L.toeZ - 0.048 * S);
    toeBumper.rotation.x = -0.34;
    bootGroup.add(toeBumper);

    // 2. Cushioned EVA Midsole + Shock Ribs
    const midProf = makeFootprintProfile(0.94, 0.96);
    const midsoleGeo = makeLoftSurface(
        [[0, midsoleY - 0.010 * S, 0], [0, midsoleY + L.midsoleH * 0.5, 0], [0, midsoleY + L.midsoleH + 0.010 * S, 0]],
        [
            { t: 0, profile: midProf, scaleX: 1.0, scaleY: 1.0 },
            { t: 0.5, profile: midProf, scaleX: 0.98, scaleY: 0.98 },
            { t: 1.0, profile: midProf, scaleX: 0.93, scaleY: 0.94 }
        ],
        { tubularSeg: 8, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const midsoleMesh = markNamedPart(makeMesh('boot_midsole', midsoleGeo, matTrim));
    bootGroup.add(midsoleMesh);

    const ribGeo = makeRoundedBox(0.022 * S, L.midsoleH * 0.65, 0.044 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const [ri, rz] of [-0.24 * S, -0.10 * S, 0.05 * S].entries()) {
            const rib = makeMesh(`boot_midsole_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matRubber);
            rib.position.set(sx * (L.bootHalfW * 0.91), midsoleY + L.midsoleH * 0.48, rz);
            bootGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 3. Sculpted Anatomical Vamp & Toe Box (+Z Loft)
    const vampPath = [
        [0, vampBaseY + 0.115 * S, -0.35 * S],
        [0, vampBaseY + 0.125 * S, -0.16 * S],
        [0, vampBaseY + 0.112 * S, 0.04 * S],
        [0, vampBaseY + 0.088 * S, 0.22 * S],
        [0, vampBaseY + 0.068 * S, 0.35 * S],
        [0, vampBaseY + 0.048 * S, 0.415 * S]
    ];
    const vampStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.112 * S, scaleY: 0.122 * S },
        { t: 0.25, profile: 'd_trim', scaleX: 0.128 * S, scaleY: 0.140 * S },
        { t: 0.52, profile: 'd_trim', scaleX: 0.122 * S, scaleY: 0.148 * S },
        { t: 0.76, profile: 'd_trim', scaleX: 0.096 * S, scaleY: 0.152 * S },
        { t: 0.92, profile: 'd_trim', scaleX: 0.072 * S, scaleY: 0.130 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.082 * S }
    ];
    const vampGeo = makeLoftSurface(vampPath, vampStations, {
        tubularSeg: 16, radialSeg: 20, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    });
    const vampMesh = markNamedPart(makeMesh('boot_vamp_loft', vampGeo, matLeather));
    bootGroup.add(vampMesh);

    const toeCapMesh = markNamedPart(makeMesh(
        'boot_toe_cap',
        makeRoundedBox(0.245 * S, 0.115 * S, 0.195 * S, 0.048 * S, 3, 2.35),
        matLeather
    ));
    toeCapMesh.position.set(0, vampBaseY + 0.068 * S, 0.295 * S);
    toeCapMesh.rotation.x = 0.12;
    bootGroup.add(toeCapMesh);

    // 4. Ballistic Cordura Upper Shaft (+Y Loft) + Padded Collar + Recessed Interior
    const shaftRingBase = makeEllipticalRing(L.shaftRx * 1.06, L.shaftRz * 1.08, 22, 0.08);
    const shaftRingMid = makeEllipticalRing(L.shaftRx * 0.96, L.shaftRz * 0.96, 22, 0.10);
    const shaftRingTop = makeEllipticalRing(L.shaftRx * 1.04, L.shaftRz * 1.05, 22, 0.06);
    const shaftPath = [
        [0, vampBaseY + 0.05 * S, L.shaftZ + 0.02 * S],
        [0, vampBaseY + L.shaftH * 0.38, L.shaftZ + 0.008 * S],
        [0, vampBaseY + L.shaftH * 0.74, L.shaftZ - 0.008 * S],
        [0, shaftTopY, L.shaftZ - 0.018 * S]
    ];
    const shaftGeo = makeLoftSurface(shaftPath, [
        { t: 0.0, profile: shaftRingBase, scaleX: 1.0, scaleY: 1.0 },
        { t: 0.38, profile: shaftRingMid, scaleX: 1.0, scaleY: 1.0 },
        { t: 0.74, profile: shaftRingMid, scaleX: 1.02, scaleY: 1.01 },
        { t: 1.0, profile: shaftRingTop, scaleX: 1.0, scaleY: 1.0 }
    ], { tubularSeg: 14, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const shaftMesh = markNamedPart(makeMesh('boot_shaft_loft', shaftGeo, matCordura));
    bootGroup.add(shaftMesh);

    const collarPts = [];
    const collarSegs = 20;
    for (let i = 0; i < collarSegs; i++) {
        const a = (i / collarSegs) * Math.PI * 2;
        const cx = Math.cos(a) * L.shaftRx * 1.05;
        const cz = L.shaftZ - 0.018 * S + Math.sin(a) * L.shaftRz * 1.06;
        // Slight Achilles dip at the back (-Z)
        const cy = shaftTopY + 0.012 * S - (Math.sin(a) < 0 ? 0.028 * S * (-Math.sin(a)) : 0);
        collarPts.push([cx, cy, cz]);
    }
    const collarMesh = markNamedPart(makeMesh(
        'boot_collar_pad',
        makeTaperedTube(collarPts, 0.032 * S, 24, 10, { closed: true }),
        matLeather
    ));
    bootGroup.add(collarMesh);

    const innerRing = makeEllipticalRing(L.shaftRx * 0.80, L.shaftRz * 0.80, 18, 0.05);
    const innerLiningGeo = makeLoftSurface(
        [[0, shaftTopY - 0.14 * S, L.shaftZ - 0.015 * S], [0, shaftTopY + 0.008 * S, L.shaftZ - 0.018 * S]],
        [
            { t: 0.0, profile: innerRing, scaleX: 0.92, scaleY: 0.92 },
            { t: 1.0, profile: innerRing, scaleX: 1.0, scaleY: 1.0 }
        ],
        { tubularSeg: 4, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const innerLining = makeMesh('boot_inner_lining', innerLiningGeo, matLining);
    bootGroup.add(innerLining);

    const insoleMesh = makeMesh(
        'boot_insole_pad',
        makeRoundedBox(L.shaftRx * 1.35, 0.024 * S, L.shaftRz * 1.35, 0.010 * S, 2, 2.4),
        matTrim
    );
    insoleMesh.position.set(0, shaftTopY - 0.125 * S, L.shaftZ - 0.015 * S);
    bootGroup.add(insoleMesh);

    // 5. Gusseted Tongue + Woven Brand Patch + Eyestays + Speed-Lace System
    const tonguePts = [
        [0, vampBaseY + 0.125 * S, 0.14 * S],
        [0, vampBaseY + 0.195 * S, 0.05 * S],
        [0, vampBaseY + L.shaftH * 0.56, L.shaftZ + L.shaftRz * 0.98],
        [0, shaftTopY + 0.042 * S, L.shaftZ + L.shaftRz * 0.92]
    ];
    const tongueGeo = makeTaperedTube(tonguePts, [0.026 * S, 0.028 * S, 0.026 * S, 0.022 * S], 14, 10, {
        profile: 'strap', aspect: 3.1, widthHint: [1, 0, 0]
    });
    const tongueMesh = markNamedPart(makeMesh('boot_tongue', tongueGeo, matCordura));
    bootGroup.add(tongueMesh);

    const tongueBadge = markNamedPart(makeMesh(
        'boot_tongue_badge',
        makeRoundedBox(0.115 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4),
        matLeather
    ));
    tongueBadge.position.set(0, shaftTopY - 0.006 * S, L.shaftZ + L.shaftRz * 1.05);
    tongueBadge.rotation.x = -0.14;
    bootGroup.add(tongueBadge);

    const matTongueDecal = makeCanvasDecal('mat_boot_tongue_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('VANGUARD', 36, 98, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 122, w - 72, 14);
    }, { width: 384, height: 192, transparent: false });
    mountSurfaceDecal('boot_tongue_patch', tongueBadge, matTongueDecal, [0.095 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: bootGroup
    });

    const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.0055 * S, 8, 12);
    const rLace = 0.0095 * S;
    const laceRowCount = 5;
    const eyeletPositionsL = [];
    const eyeletPositionsR = [];

    for (const sx of [-1, 1]) {
        const stayPts = [
            [sx * 0.098 * S, vampBaseY + 0.132 * S, 0.14 * S],
            [sx * 0.092 * S, vampBaseY + 0.215 * S, 0.055 * S],
            [sx * 0.088 * S, vampBaseY + L.shaftH * 0.56, L.shaftZ + L.shaftRz * 0.96],
            [sx * 0.088 * S, shaftTopY - 0.032 * S, L.shaftZ + L.shaftRz * 0.90]
        ];
        const stayGeo = makeTaperedTube(stayPts, [0.018 * S, 0.020 * S, 0.020 * S, 0.018 * S], 12, 8, {
            profile: 'strap', aspect: 1.9, widthHint: [1, 0, 0]
        });
        bootGroup.add(makeMesh(`boot_eyestay_${sx > 0 ? 'l' : 'r'}`, stayGeo, matLeather));
    }

    for (let i = 0; i < laceRowCount; i++) {
        const u = i / (laceRowCount - 1);
        const ey = (vampBaseY + 0.155 * S) + u * (shaftTopY - 0.055 * S - (vampBaseY + 0.155 * S));
        const ez = (0.12 * S) * (1 - u) + (L.shaftZ + L.shaftRz * 0.99) * u + Math.sin(u * Math.PI) * 0.025 * S;
        const ex = (0.072 * S) * (1 - u * 0.08);
        eyeletPositionsL.push([ex, ey, ez]);
        eyeletPositionsR.push([-ex, ey, ez]);
        for (const sx of [-1, 1]) {
            const eyelet = makeMesh(`boot_eyelet_${sx > 0 ? 'l' : 'r'}_${i + 1}`, eyeletGeo, matHardware);
            eyelet.position.set(sx * ex, ey, ez);
            eyelet.rotation.y = sx * 0.45;
            bootGroup.add(eyelet);
        }
    }
    eyeletGeo.dispose();

    for (let i = 0; i < laceRowCount - 1; i++) {
        const pL0 = eyeletPositionsL[i];
        const pR1 = eyeletPositionsR[i + 1];
        const pR0 = eyeletPositionsR[i];
        const pL1 = eyeletPositionsL[i + 1];
        const midA = [(pL0[0] + pR1[0]) * 0.5, (pL0[1] + pR1[1]) * 0.5, (pL0[2] + pR1[2]) * 0.5 + 0.022 * S];
        const midB = [(pR0[0] + pL1[0]) * 0.5, (pR0[1] + pL1[1]) * 0.5, (pR0[2] + pL1[2]) * 0.5 + 0.015 * S];
        bootGroup.add(makeMesh(`boot_lace_a_${i + 1}`, makeTaperedTube([pL0, midA, pR1], rLace, 10, 6), matTrim));
        bootGroup.add(makeMesh(`boot_lace_b_${i + 1}`, makeTaperedTube([pR0, midB, pL1], rLace, 10, 6), matTrim));
    }

    const topL = eyeletPositionsL[laceRowCount - 1];
    const topR = eyeletPositionsR[laceRowCount - 1];
    const knotCenter = [0, topL[1] + 0.008 * S, topL[2] + 0.024 * S];
    const laceKnot = makeMesh('boot_lace_knot', makeRoundedBox(0.036 * S, 0.026 * S, 0.026 * S, 0.010 * S, 2, 2.3), matTrim);
    laceKnot.position.set(knotCenter[0], knotCenter[1], knotCenter[2]);
    bootGroup.add(laceKnot);
    for (const sx of [-1, 1]) {
        const bowPts = [
            knotCenter,
            [sx * 0.068 * S, knotCenter[1] + 0.025 * S, knotCenter[2] + 0.018 * S],
            [sx * 0.082 * S, knotCenter[1] - 0.018 * S, knotCenter[2] + 0.006 * S],
            knotCenter
        ];
        bootGroup.add(makeMesh(`boot_lace_bow_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(bowPts, rLace * 0.92, 12, 6), matTrim));
    }

    // 6. Molded Heel Counter, Back Stay & Rear Paracord Pull Loop (Back 3/4 Polish)
    const heelCounter = markNamedPart(makeMesh(
        'boot_heel_counter',
        makeRoundedBox(L.shaftRx * 2.15, 0.165 * S, 0.135 * S, 0.042 * S, 3, 2.35),
        matLeather
    ));
    heelCounter.position.set(0, vampBaseY + 0.092 * S, L.heelZ + 0.088 * S);
    bootGroup.add(heelCounter);

    const backStay = makeMesh(
        'boot_back_stay',
        makeRoundedBox(0.068 * S, L.shaftH * 0.88, 0.038 * S, 0.012 * S, 2, 2.4),
        matLeather
    );
    backStay.position.set(0, vampBaseY + L.shaftH * 0.50, L.shaftZ - L.shaftRz * 0.98);
    backStay.rotation.x = 0.06;
    bootGroup.add(backStay);

    const pullLoopPts = [
        [0, shaftTopY - 0.025 * S, L.shaftZ - L.shaftRz * 0.96],
        [0, shaftTopY + 0.038 * S, L.shaftZ - L.shaftRz * 1.24],
        [0, shaftTopY + 0.068 * S, L.shaftZ - L.shaftRz * 1.05],
        [0, shaftTopY + 0.005 * S, L.shaftZ - L.shaftRz * 0.86]
    ];
    const pullLoop = markNamedPart(makeMesh(
        'boot_pull_loop',
        makeTaperedTube(pullLoopPts, 0.012 * S, 12, 8, { profile: 'strap', aspect: 2.2, widthHint: [1, 0, 0] }),
        matTrim
    ));
    bootGroup.add(pullLoop);

    // 7. Toggleable Tactical Ankle Armor, Cobra Cinch Strap & Medial Speed-Zip
    if (hasAnkleArmor) {
        const guardY = vampBaseY + L.shaftH * 0.34;
        const guardL = markNamedPart(makeMesh(
            'boot_ankle_guard_l',
            makeRecessedPanel(0.040 * S, 0.155 * S, 0.175 * S, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+x' }),
            matTrim
        ));
        guardL.position.set(L.shaftRx * 0.94, guardY, L.shaftZ + 0.01 * S);

        const guardR = markNamedPart(makeMesh(
            'boot_ankle_guard_r',
            makeRecessedPanel(0.040 * S, 0.155 * S, 0.175 * S, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '-x' }),
            matTrim
        ));
        guardR.position.set(-L.shaftRx * 0.94, guardY, L.shaftZ + 0.01 * S);
        bootGroup.add(guardL, guardR);

        const rivetGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-0.052 * S, 0.052 * S]) {
                const rivet = makeMesh(`boot_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
                rivet.rotation.z = Math.PI * 0.5;
                rivet.position.set(sx * (L.shaftRx * 0.94 + 0.018 * S), guardY + 0.042 * S, L.shaftZ + 0.01 * S + sz);
                bootGroup.add(rivet);
            }
        }
        rivetGeo.dispose();

        // Asymmetric Lateral Tactical Cinch Strap & Quick-Release Cobra Buckle
        const strapY = vampBaseY + L.shaftH * 0.68;
        const strapPts = [];
        const strapSegs = 20;
        for (let i = 0; i < strapSegs; i++) {
            const a = (i / strapSegs) * Math.PI * 2;
            strapPts.push([
                Math.cos(a) * L.shaftRx * 1.12,
                strapY,
                L.shaftZ - 0.006 * S + Math.sin(a) * L.shaftRz * 1.12
            ]);
        }
        const cinchStrap = markNamedPart(makeMesh(
            'boot_cinch_strap',
            makeTaperedTube(strapPts, 0.014 * S, 22, 8, { closed: true, profile: 'strap', aspect: 2.8, widthHint: [0, 1, 0] }),
            matRubber
        ));
        bootGroup.add(cinchStrap);

        const buckleBody = markNamedPart(makeMesh(
            'boot_cobra_buckle',
            makeRoundedBox(0.036 * S, 0.068 * S, 0.092 * S, 0.009 * S, 2, 2.5),
            matHardware
        ));
        buckleBody.position.set(L.shaftRx * 1.14, strapY, L.shaftZ + 0.012 * S);
        bootGroup.add(buckleBody);

        const buckleClasp = makeMesh(
            'boot_cobra_clasp',
            makeRoundedBox(0.022 * S, 0.042 * S, 0.042 * S, 0.006 * S, 2, 2.4),
            matRubber
        );
        buckleClasp.position.set(L.shaftRx * 1.14 + 0.014 * S, strapY, L.shaftZ + 0.012 * S);
        bootGroup.add(buckleClasp);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bootGroup, [L.shaftRx * 1.14 + 0.024 * S, strapY, L.shaftZ + 0.012 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
        }));
        const beaconPip = makeMesh('boot_buckle_beacon', makeRoundedBox(0.010 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.4), matGlow, false);
        corePivot.add(beaconPip);

        // Asymmetric Medial (-X) Speed-Zipper Track & Pull Tab
        const zipTrack = markNamedPart(makeMesh(
            'boot_speed_zip_track',
            makeRoundedBox(0.018 * S, L.shaftH * 0.72, 0.030 * S, 0.005 * S, 2, 2.4),
            matHardware
        ));
        zipTrack.position.set(-L.shaftRx * 1.02, vampBaseY + L.shaftH * 0.54, L.shaftZ + 0.035 * S);
        const zipPull = makeMesh(
            'boot_speed_zip_pull',
            makeRoundedBox(0.014 * S, 0.048 * S, 0.022 * S, 0.004 * S, 2, 2.4),
            matHardware
        );
        zipPull.position.set(-L.shaftRx * 1.06, vampBaseY + L.shaftH * 0.84, L.shaftZ + 0.035 * S);
        zipPull.rotation.z = -0.18;
        bootGroup.add(zipTrack, zipPull);
    }

    addSocket('label_anchor', animGroup, [0, shaftTopY + 0.14 * S, L.shaftZ * 0.3], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(bootGroup, { name: 'col_boot_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_boot_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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