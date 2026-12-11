// Asset: arrow_quiver | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arrow_quiver',
    name: 'Ranger Hunter Quiver',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    subArchetype: 'ammo_quiver',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'quiver_ammo'],
    sceneTags: ['quiver', 'arrows', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_forest', options: ['ranger_forest', 'shadow_hunter', 'royal_gilded'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        arrowCount: { type: 'number', group: 'structure', default: 5, min: 2, max: 8, step: 1 },
        swayAngle: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Forest Worn', values: { colorway: 'ranger_forest', strapMode: 'worn', arrowCount: 5, swayAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Lightweight', values: { colorway: 'ranger_forest', strapMode: 'tucked', arrowCount: 3, swayAngle: 0.4, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Siege Quiver', values: { colorway: 'royal_gilded', strapMode: 'worn', arrowCount: 8, swayAngle: -0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Shadow Hunter Stealth', values: { colorway: 'shadow_hunter', strapMode: 'worn', arrowCount: 6, swayAngle: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tucked Gilded Pack', values: { colorway: 'royal_gilded', strapMode: 'tucked', arrowCount: 4, swayAngle: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ranger_longbow', 'ranger_scout_boots', 'feathered_arrow_projectile', 'hunters_leather_bracers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_forest', 'shadow_hunter', 'royal_gilded'], 'ranger_forest');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const arrowCount = clampInt(options.arrowCount, 2, 8, 5);
    const swayAngle = clamp(options.swayAngle, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, arrowCount, swayAngle, nightMode, scale: S });

    const PALETTES = {
        ranger_forest: { main: '#5A3A22', trim: '#3B8C5A', metal: '#7A828E', feather: '#FFF6E5', glow: '#FF9E2C' },
        shadow_hunter: { main: '#3A414A', trim: '#C93B4B', metal: '#3A414A', feather: '#525964', glow: '#FF3B6B' },
        royal_gilded: { main: '#2F6FD6', trim: '#D4A24C', metal: '#B8C4D0', feather: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_forest;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier: 1, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        depth: 0.12 * S,
        width: 0.16 * S,
        height: 0.48 * S,
        backClearZ: clr.hubClearZ * S + 0.015 * S,
        yOffset: clr.pauldronClearY * S + 0.02 * S
    });

    // Material specifications
    const matLeather = makeMat('mat_leather_body', 'wood_natural', { color: pal.main, roughness: 0.72, metalness: 0.05, microKind: 'leather' });
    const matTrim = makeMat('mat_trim_accent', 'cloth_accent', { color: pal.trim, roughness: 0.58, metalness: 0.08 });
    const matMetal = makeMat('mat_metal_buckles', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55 });
    const matFeather = makeMat('mat_fletching', 'cloth_accent', { color: pal.feather, roughness: 0.85, metalness: 0.02 });
    const matArrowShaft = makeMat('mat_arrow_shaft', 'wood_natural', { color: '#C29C75', roughness: 0.65, metalness: 0.05 });
    const matGlow = makeMat('mat_glow_core', 'emissive_core', {
        color: pal.glow, roughness: 0.15, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.15, nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_forest;
        if (matByName.mat_leather_body) matByName.mat_leather_body.color.set(p.main);
        if (matByName.mat_trim_accent) matByName.mat_trim_accent.color.set(p.trim);
        if (matByName.mat_metal_buckles) matByName.mat_metal_buckles.color.set(p.metal);
        if (matByName.mat_fletching) matByName.mat_fletching.color.set(p.feather);
        if (matByName.mat_glow_core) {
            matByName.mat_glow_core.color.set(p.glow);
            setDayEmissive(matByName.mat_glow_core, p.glow, 0.15);
            setNightEmissive(matByName.mat_glow_core, p.glow, 1.5);
        }
    });

    // Root Anchor
    const packRoot = markNamedPart(makeBonePivot('attach_root', animGroup, [0, L.yOffset, L.backClearZ], {
        role: 'accessory_anchor', kind: 'skinned_bone', order: 'XYZ'
    }));

    // Sway Joint (prevents clipping & adds physical lag simulation)
    const swayLimitX = swayAngle * 6.0;
    const swayPivot = makeBonePivot('pack_sway_pivot', packRoot, [0, 0, 0.015 * S], {
        role: 'backpack_sway', kind: 'skinned_bone', order: 'YXZ',
        axes: ['x', 'z'], limitsDeg: { x: [-4 + swayLimitX, 14 + swayLimitX], z: [-6, 6] }
    });

    // Quiver Main Cylindrical Shell
    const mainBodyGroup = makeMesh('quiver_main_body', makeRoundedBox(L.width, L.height, L.depth, 0.022 * S, 3, 2.5), matLeather);
    mainBodyGroup.rotation.x = 0.18; // Stylized back lean angle
    swayPivot.add(mainBodyGroup);

    // Leather Accent Bands / Straps on the cylinder body
    const bandTop = makeMesh('quiver_accent_band_top', makeRoundedBox(L.width * 1.05, 0.05 * S, L.depth * 1.05, 0.008 * S, 2, 2.4), matTrim);
    bandTop.position.set(0, L.height * 0.38, 0);
    const bandBottom = makeMesh('quiver_accent_band_bot', makeRoundedBox(L.width * 1.05, 0.04 * S, L.depth * 1.05, 0.008 * S, 2, 2.4), matTrim);
    bandBottom.position.set(0, -L.height * 0.35, 0);
    mainBodyGroup.add(bandTop, bandBottom);

    // Gilded crest on the center of the quiver body
    const crestPlate = makeMesh('quiver_gilded_crest', makeRoundedBox(0.06 * S, 0.06 * S, 0.012 * S, 0.004 * S, 2, 2.5), matTrim);
    crestPlate.position.set(0, 0, L.depth * 0.48);
    const crestGem = makeMesh('quiver_crest_gem', makeFaceted(new THREE.OctahedronGeometry(0.02 * S, 0)), matGlow, false);
    crestGem.position.set(0, 0, 0.01 * S);
    crestPlate.add(crestGem);
    mainBodyGroup.add(crestPlate);

    // Shoulder Harness Conformed Straps
    if (strapMode === 'worn') {
        // Torso-hugging conformed cross straps running through host anchors
        const strap1 = makeTorsoConformedStrap(clr, [0.08 * S, 0.20 * S, -0.01 * S], [-0.08 * S, -0.22 * S, -0.01 * S], {
            mode: 'cross_chest',
            strapWidth: 0.035 * S
        });
        const strapMesh1 = makeMesh('quiver_harness_strap', strap1, matLeather);
        packRoot.add(strapMesh1);

        // Metal Adjustment Ring / Buckle
        const metalRing = makeMesh('quiver_harness_buckle', makeRoundedBox(0.045 * S, 0.045 * S, 0.01 * S, 0.005 * S, 2, 2.4), matMetal);
        metalRing.position.set(0.04 * S, 0.05 * S, -clr.innerRz * S - 0.01 * S);
        packRoot.add(metalRing);
    }

    // Arrow Compartment Inside the Quiver
    const arrowBundlePivot = makeBonePivot('arrow_bundle_pivot', mainBodyGroup, [0, L.height * 0.3, 0], {
        role: 'ammo_container', kind: 'skinned_bone', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    });

    for (let i = 0; i < arrowCount; i++) {
        // Generate staggered, natural-looking procedural positions for arrow shafts
        const t = i / (arrowCount - 1 || 1);
        const randSeedX = Math.sin(i * 14.53) * 0.035 * S;
        const randSeedZ = Math.cos(i * 8.21) * 0.025 * S;
        const randHeight = L.height * 0.35 + Math.sin(i * 3.14) * 0.04 * S;
        
        const arrowGroup = new THREE.Group();
        arrowGroup.name = `arrow_instance_${i}`;
        arrowGroup.position.set(randSeedX, randHeight, randSeedZ);
        arrowGroup.rotation.set(
            (Math.sin(i * 2.5) * 0.08), 
            0, 
            (Math.cos(i * 3.7) * 0.08)
        );

        // Shaft (extends into quiver)
        const shaftMesh = makeMesh(`arrow_shaft_${i}`, makeTaperedTube([[0, 0, 0], [0, 0.35 * S, 0]], [0.006 * S, 0.006 * S], 8, 4), matArrowShaft);
        arrowGroup.add(shaftMesh);

        // Fletching Feathers (3 fletch vanes)
        for (let j = 0; j < 3; j++) {
            const rotY = (j * Math.PI * 2 / 3);
            const featherMesh = makeMesh(`arrow_feather_${i}_${j}`, makeRoundedBox(0.002 * S, 0.08 * S, 0.018 * S, 0.001 * S, 1, 2.0), matFeather);
            featherMesh.position.set(0, 0.30 * S, 0);
            featherMesh.rotation.y = rotY;
            featherMesh.rotation.z = -0.06; // Lean fletching slightly back
            arrowGroup.add(featherMesh);
        }

        // Arrow nock (glowing tip)
        const nockMesh = makeMesh(`arrow_nock_${i}`, makeTaperedTube([[0, 0.34 * S, 0], [0, 0.37 * S, 0]], [0.006 * S, 0.002 * S], 6, 4), matGlow);
        arrowGroup.add(nockMesh);

        arrowBundlePivot.add(arrowGroup);
    }

    // Top drawing socket for standard project projectiles (Bows can attach draw triggers here)
    addSocket('socket_arrow_draw', arrowBundlePivot, [0, L.height * 0.65, 0], [0, 0, 0], { accepts: ['projectile'] });
    addSocket('attach_root', packRoot, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });

    // Oriented OBB Colliders covering main volume
    addCollider({
        name: 'col_quiver_main',
        type: 'box',
        parentNode: mainBodyGroup,
        center: [0, 0, 0],
        halfExtents: [L.width * 0.52, L.height * 0.52, L.depth * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            quiverHeight: Number(L.height.toFixed(4)),
            weightClass: 'lightweight_accessory'
        }
    });
}